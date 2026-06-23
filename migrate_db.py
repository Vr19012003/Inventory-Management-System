from sqlalchemy import text
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), 'backend')))
from app.database import engine

with engine.connect() as conn:
    try:
        print("Adding category and image_url to products...")
        conn.execute(text("ALTER TABLE products ADD COLUMN IF NOT EXISTS category VARCHAR(100);"))
        conn.execute(text("ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url VARCHAR(500);"))
        conn.commit()
    except Exception as e:
        print(f"Error updating products: {e}")

    try:
        print("Adding company_name and is_active to customers...")
        conn.execute(text("ALTER TABLE customers ADD COLUMN IF NOT EXISTS company_name VARCHAR(255);"))
        conn.execute(text("ALTER TABLE customers ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE NOT NULL;"))
        conn.commit()
    except Exception as e:
        print(f"Error updating customers: {e}")

print("Migration complete.")
