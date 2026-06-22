from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from .config import settings

# SSL mode and channel_binding are already embedded in DATABASE_URL
# (?sslmode=require&channel_binding=require), so we don't pass conflicting
# connect_args — psycopg2 reads them from the URL directly.
engine = create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,  # reconnect on dropped connections (important for Neon's serverless idle)
    pool_size=5,
    max_overflow=10,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    """FastAPI dependency: yields a DB session and closes it after the request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
