from fastapi import FastAPI, Request, Depends
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import IntegrityError

from .database import engine, Base
from .config import settings
from .auth import get_current_user
from .routers import products, customers, orders, dashboard
from .routers import auth as auth_router

# ---------------------------------------------------------------------------
# Create all DB tables on startup (idempotent — won't drop existing data)
# ---------------------------------------------------------------------------
Base.metadata.create_all(bind=engine)

# ---------------------------------------------------------------------------
# App
# ---------------------------------------------------------------------------
app = FastAPI(
    title="Inventory & Order Management API",
    description=(
        "Full CRUD for products, customers, and orders with JWT authentication. "
        "Register/login at /auth/register and /auth/login to get a Bearer token. "
        "All other endpoints require Authorization: Bearer <token>. "
        "Swagger UI at /docs — ReDoc at /redoc."
    ),
    version="2.0.0",
)

# ---------------------------------------------------------------------------
# CORS
# ---------------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Global exception handlers
# ---------------------------------------------------------------------------

@app.exception_handler(IntegrityError)
async def integrity_error_handler(request: Request, exc: IntegrityError):
    return JSONResponse(
        status_code=409,
        content={"detail": "A record with these unique values already exists."},
    )


@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal server error occurred. Please try again."},
    )


# ---------------------------------------------------------------------------
# Routers
# Auth routes are PUBLIC — no token needed for login/register
# All other routes require a valid JWT (via dependencies=[Depends(get_current_user)])
# ---------------------------------------------------------------------------
app.include_router(auth_router.router)

app.include_router(
    products.router,
    dependencies=[Depends(get_current_user)],
)
app.include_router(
    customers.router,
    dependencies=[Depends(get_current_user)],
)
app.include_router(
    orders.router,
    dependencies=[Depends(get_current_user)],
)
app.include_router(
    dashboard.router,
    dependencies=[Depends(get_current_user)],
)


# ---------------------------------------------------------------------------
# Health check (public — no auth required, used by Docker healthcheck)
# ---------------------------------------------------------------------------
@app.get("/health", tags=["System"])
def health_check():
    return {"status": "ok", "version": "2.0.0"}
