from app.database import engine, Base
from app import models

# Import models to ensure they are registered with Base
_ = models.Product
_ = models.Customer
_ = models.Order
_ = models.OrderItem
_ = models.User

print("Dropping all non-user tables forcefully...")

with engine.connect() as conn:
    conn.execute(models.OrderItem.__table__.delete())
    conn.execute(models.Order.__table__.delete())
    
    # Actually drop tables
    models.OrderItem.__table__.drop(conn, checkfirst=True)
    models.Order.__table__.drop(conn, checkfirst=True)
    models.Product.__table__.drop(conn, checkfirst=True)
    models.Customer.__table__.drop(conn, checkfirst=True)
    conn.commit()

print("Recreating tables...")
Base.metadata.create_all(bind=engine)
print("Done!")
