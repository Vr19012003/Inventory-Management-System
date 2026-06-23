"""
CRUD operations — all business logic lives here, not in routers.
Each function takes a SQLAlchemy session and typed schemas.
"""
from decimal import Decimal
from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException

from . import models, schemas
from .config import settings


# ---------------------------------------------------------------------------
# Products
# ---------------------------------------------------------------------------

def get_products(db: Session, skip: int = 0, limit: int = 100) -> List[models.Product]:
    return db.query(models.Product).order_by(models.Product.created_at.desc()).offset(skip).limit(limit).all()


def get_product(db: Session, product_id: int) -> models.Product:
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail=f"Product {product_id} not found")
    return product


def get_product_by_sku(db: Session, sku: str) -> Optional[models.Product]:
    return db.query(models.Product).filter(models.Product.sku == sku.upper()).first()


def create_product(db: Session, product: schemas.ProductCreate) -> models.Product:
    if get_product_by_sku(db, product.sku):
        raise HTTPException(status_code=409, detail=f"Product with SKU '{product.sku}' already exists")
    db_product = models.Product(**product.model_dump())
    db_product.sku = db_product.sku.upper()
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product


def update_product(db: Session, product_id: int, product: schemas.ProductUpdate) -> models.Product:
    db_product = get_product(db, product_id)
    update_data = product.model_dump(exclude_unset=True)

    # If SKU is being updated, check for conflict
    if "sku" in update_data:
        update_data["sku"] = update_data["sku"].upper()
        existing = get_product_by_sku(db, update_data["sku"])
        if existing and existing.id != product_id:
            raise HTTPException(status_code=409, detail=f"Product with SKU '{update_data['sku']}' already exists")

    for field, value in update_data.items():
        setattr(db_product, field, value)

    db.commit()
    db.refresh(db_product)
    return db_product


def delete_product(db: Session, product_id: int) -> None:
    db_product = get_product(db, product_id)
    db.delete(db_product)
    db.commit()


def count_products(db: Session) -> int:
    return db.query(models.Product).count()


# ---------------------------------------------------------------------------
# Customers
# ---------------------------------------------------------------------------

def get_customers(db: Session, skip: int = 0, limit: int = 100) -> List[models.Customer]:
    return db.query(models.Customer).order_by(models.Customer.created_at.desc()).offset(skip).limit(limit).all()


def get_customer(db: Session, customer_id: int) -> models.Customer:
    customer = db.query(models.Customer).filter(models.Customer.id == customer_id).first()
    if not customer:
        raise HTTPException(status_code=404, detail=f"Customer {customer_id} not found")
    return customer


def get_customer_by_email(db: Session, email: str) -> Optional[models.Customer]:
    return db.query(models.Customer).filter(models.Customer.email == email.lower()).first()


def create_customer(db: Session, customer: schemas.CustomerCreate) -> models.Customer:
    if get_customer_by_email(db, customer.email):
        raise HTTPException(status_code=409, detail=f"Customer with email '{customer.email}' already exists")
    
    db_customer = models.Customer(**customer.model_dump())
    db_customer.email = db_customer.email.lower()
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    return db_customer


def delete_customer(db: Session, customer_id: int) -> None:
    db_customer = get_customer(db, customer_id)
    db.delete(db_customer)
    db.commit()


def count_customers(db: Session) -> int:
    return db.query(models.Customer).count()


# ---------------------------------------------------------------------------
# Orders — core business logic
# ---------------------------------------------------------------------------

def get_orders(db: Session, user_id: int, skip: int = 0, limit: int = 100) -> List[models.Order]:
    return (
        db.query(models.Order)
        .filter(models.Order.user_id == user_id)
        .order_by(models.Order.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_order(db: Session, order_id: int, user_id: int) -> models.Order:
    order = db.query(models.Order).filter(models.Order.id == order_id, models.Order.user_id == user_id).first()
    if not order:
        raise HTTPException(status_code=404, detail=f"Order {order_id} not found")
    return order


def create_order(db: Session, order_data: schemas.OrderCreate, user_id: int) -> models.Order:
    """
    Business rules:
    1. Customer must exist and belong to user.
    2. Every product must exist, belong to user, and have sufficient stock — no partial fulfillment.
    3. total_amount is calculated server-side (never trust client total).
    4. Stock decrements + order creation are atomic — single transaction.
    """
    # 1. Validate customer
    customer = db.query(models.Customer).filter(models.Customer.id == order_data.customer_id, models.Customer.user_id == user_id).first()
    if not customer:
        raise HTTPException(status_code=404, detail=f"Customer {order_data.customer_id} not found")

    # 2. Validate all products and stock BEFORE making any changes
    validated_items = []
    for item in order_data.items:
        product = db.query(models.Product).filter(models.Product.id == item.product_id, models.Product.user_id == user_id).first()
        if not product:
            raise HTTPException(
                status_code=404,
                detail=f"Product {item.product_id} not found"
            )
        if product.quantity_in_stock < item.quantity:
            raise HTTPException(
                status_code=400,
                detail=(
                    f"Insufficient stock for '{product.name}' (SKU: {product.sku}). "
                    f"Requested: {item.quantity}, Available: {product.quantity_in_stock}"
                )
            )
        validated_items.append((product, item.quantity))

    # 3. Calculate total server-side
    total_amount = Decimal("0.00")
    for product, quantity in validated_items:
        total_amount += Decimal(str(product.price)) * quantity

    # 4. Create order + items + decrement stock — all in one transaction
    try:
        db_order = models.Order(
            user_id=user_id,
            customer_id=order_data.customer_id,
            total_amount=total_amount,
            status=models.OrderStatus.confirmed,
        )
        db.add(db_order)
        db.flush()  # get db_order.id without committing

        for product, quantity in validated_items:
            db_item = models.OrderItem(
                order_id=db_order.id,
                product_id=product.id,
                quantity=quantity,
                unit_price_at_order=product.price,
            )
            db.add(db_item)
            # Decrement stock atomically
            product.quantity_in_stock -= quantity

        db.commit()
        db.refresh(db_order)
        return db_order

    except Exception:
        db.rollback()
        raise


def delete_order(db: Session, order_id: int, user_id: int) -> None:
    """
    Cancel an order and RESTORE stock for each line item.
    """
    db_order = get_order(db, order_id, user_id)

    try:
        # Restore stock for each item
        for item in db_order.items:
            product = db.query(models.Product).filter(models.Product.id == item.product_id, models.Product.user_id == user_id).first()
            if product:
                product.quantity_in_stock += item.quantity

        db.delete(db_order)
        db.commit()

    except Exception:
        db.rollback()
        raise


def count_orders(db: Session, user_id: int) -> int:
    return db.query(models.Order).filter(models.Order.user_id == user_id).count()


# ---------------------------------------------------------------------------
# Dashboard
# ---------------------------------------------------------------------------

def get_dashboard_summary(db: Session, user_id: int) -> schemas.DashboardSummary:
    threshold = settings.LOW_STOCK_THRESHOLD
    low_stock_items = (
        db.query(models.Product)
        .filter(models.Product.user_id == user_id, models.Product.quantity_in_stock < threshold)
        .order_by(models.Product.quantity_in_stock.asc())
        .all()
    )
    
    total_products = db.query(models.Product).filter(models.Product.user_id == user_id).count()
    total_customers = db.query(models.Customer).filter(models.Customer.user_id == user_id).count()

    orders = db.query(models.Order).filter(models.Order.user_id == user_id).order_by(models.Order.created_at.desc()).all()
    total_orders = len(orders)
    total_revenue = sum((o.total_amount for o in orders if o.status == models.OrderStatus.confirmed), Decimal("0.00"))
    recent_orders = orders[:5]

    return schemas.DashboardSummary(
        total_products=total_products,
        total_customers=total_customers,
        total_orders=total_orders,
        total_revenue=total_revenue,
        low_stock_count=len(low_stock_items),
        low_stock_items=[
            schemas.LowStockItem(
                id=p.id,
                name=p.name,
                sku=p.sku,
                quantity_in_stock=p.quantity_in_stock,
            )
            for p in low_stock_items
        ],
        recent_orders=recent_orders
    )

