from typing import List
from fastapi import APIRouter, Depends, Query, HTTPException, status
from sqlalchemy.orm import Session
from .. import crud, schemas, models
from ..database import get_db
from ..auth import get_current_user

router = APIRouter(prefix="/customers", tags=["Customers"])


@router.post("", response_model=schemas.CustomerResponse, status_code=status.HTTP_201_CREATED)
def create_customer(
    customer: schemas.CustomerCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    # Check if email exists for this user
    existing = db.query(models.Customer).filter(
        models.Customer.email == customer.email.lower(),
        models.Customer.user_id == current_user.id
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Customer with this email already exists")

    db_customer = models.Customer(
        user_id=current_user.id,
        full_name=customer.full_name,
        email=customer.email.lower(),
        phone=customer.phone,
        company_name=customer.company_name,
        is_active=customer.is_active,
    )
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    return db_customer


@router.get("", response_model=List[schemas.CustomerResponse])
def get_customers(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    customers = db.query(models.Customer).filter(
        models.Customer.user_id == current_user.id
    ).offset(skip).limit(limit).all()
    return customers


@router.get("/{customer_id}", response_model=schemas.CustomerResponse)
def get_customer(
    customer_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    customer = db.query(models.Customer).filter(
        models.Customer.id == customer_id,
        models.Customer.user_id == current_user.id
    ).first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    return customer


@router.delete("/{customer_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_customer(
    customer_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_customer = db.query(models.Customer).filter(
        models.Customer.id == customer_id,
        models.Customer.user_id == current_user.id
    ).first()
    if not db_customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    if db_customer.orders:
        raise HTTPException(
            status_code=400,
            detail="Cannot delete customer because they have existing orders."
        )

    db.delete(db_customer)
    db.commit()
