from app.database import engine, Base
from app import models

# Import models to ensure they are registered with Base
_ = models.Product
_ = models.Customer
_ = models.Order
_ = models.OrderItem

print("Dropping tables (excluding users)...")
models.OrderItem.__table__.drop(engine, checkfirst=True)
models.Order.__table__.drop(engine, checkfirst=True)
models.Product.__table__.drop(engine, checkfirst=True)
models.Customer.__table__.drop(engine, checkfirst=True)
print("Done. Tables will be recreated on next app startup.")
