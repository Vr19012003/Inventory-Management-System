from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import crud, schemas, models
from ..database import get_db
from ..auth import get_current_user

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/summary", response_model=schemas.DashboardSummary)
def get_dashboard_summary(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Returns aggregate counts and low-stock alerts for the dashboard.
    Low-stock threshold is configurable via LOW_STOCK_THRESHOLD env var (default: 10).
    """
    return crud.get_dashboard_summary(db, user_id=current_user.id)
