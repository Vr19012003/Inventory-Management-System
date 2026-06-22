from typing import List
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from .. import crud, schemas
from ..database import get_db
from ..auth import get_current_user

router = APIRouter(prefix="/orders", tags=["Orders"])


def _build_order_response(order) -> schemas.OrderResponse:
    """Convert ORM Order to OrderResponse, enriching with related data."""
    items = []
    for item in order.items:
        items.append(
            schemas.OrderItemResponse(
                id=item.id,
                product_id=item.product_id,
                product_name=item.product.name if item.product else None,
                product_sku=item.product.sku if item.product else None,
                quantity=item.quantity,
                unit_price_at_order=item.unit_price_at_order,
            )
        )
    return schemas.OrderResponse(
        id=order.id,
        customer_id=order.customer_id,
        customer_name=order.customer.full_name if order.customer else None,
        customer_email=order.customer.email if order.customer else None,
        total_amount=order.total_amount,
        status=order.status,
        created_at=order.created_at,
        items=items,
    )


@router.get("", response_model=List[schemas.OrderResponse])
def list_orders(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    db: Session = Depends(get_db),
    current_user: schemas.UserResponse = Depends(get_current_user),
):
    """List all orders (paginated), newest first."""
    orders = crud.get_orders(db, user_id=current_user.id, skip=skip, limit=limit)
    return [_build_order_response(o) for o in orders]


@router.get("/{order_id}", response_model=schemas.OrderResponse)
def get_order(
    order_id: int, 
    db: Session = Depends(get_db),
    current_user: schemas.UserResponse = Depends(get_current_user)
):
    """Get a single order with full line-item detail."""
    order = crud.get_order(db, order_id=order_id, user_id=current_user.id)
    return _build_order_response(order)


@router.post("", response_model=schemas.OrderResponse, status_code=201)
def create_order(
    order_data: schemas.OrderCreate, 
    db: Session = Depends(get_db),
    current_user: schemas.UserResponse = Depends(get_current_user)
):
    """
    Create an order.
    - Validates customer and all products exist for user.
    - Rejects if any product has insufficient stock.
    - Decrements stock atomically.
    """
    order = crud.create_order(db, order_data=order_data, user_id=current_user.id)
    return _build_order_response(order)


@router.delete("/{order_id}", status_code=204)
def delete_order(
    order_id: int, 
    db: Session = Depends(get_db),
    current_user: schemas.UserResponse = Depends(get_current_user)
):
    """
    Cancel and delete an order.
    Stock is restored for each line item.
    """
    crud.delete_order(db, order_id=order_id, user_id=current_user.id)
