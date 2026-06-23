from sqlalchemy import text
from app.database import engine

with engine.connect() as conn:
    print("Migrating products...")
    conn.execute(text("ALTER TABLE products ADD COLUMN IF NOT EXISTS category VARCHAR(100);"))
    conn.execute(text("ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url VARCHAR(500);"))
    
    print("Migrating customers...")
    conn.execute(text("ALTER TABLE customers ADD COLUMN IF NOT EXISTS company_name VARCHAR(255);"))
    conn.execute(text("ALTER TABLE customers ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE NOT NULL;"))
    
    conn.commit()
    print("Migration successful.")
