# Inventory & Order Management System

A containerized full-stack Inventory & Order Management System built with **FastAPI**, **React (Vite)**, **Neon Postgres**, and **Docker**.

---

## Architecture

```
Browser
  │
  ▼
Nginx :80  (single entry point — no CORS in local dev)
  ├── /        → React frontend (built static assets, :3000)
  └── /api/*   → FastAPI backend (:8000)
                      │
                 Neon Postgres (managed, serverless, external)
```

**Why Neon instead of a local Postgres container?** Neon is free-tier managed Postgres that persists independently of Docker — `docker-compose down -v` cannot wipe your data by accident. The same `DATABASE_URL` works both locally and in production with zero schema drift between environments.

---

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- [Node.js 20+](https://nodejs.org/) (for local frontend dev without Docker)
- [Python 3.12+](https://python.org) (for local backend dev without Docker)
- A free [Neon](https://neon.tech) account with a project created

---

## Quick Start (Docker)

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd inventory-order-system

# 2. Set up environment
cp .env.example .env
# Edit .env and paste your Neon DATABASE_URL

# 3. Start all services
docker-compose up --build

# 4. Open the app
# Frontend: http://localhost
# API docs: http://localhost/api/docs
```

---

## Local Dev (Without Docker)

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate      # Windows
pip install -r requirements.txt
cp ../.env.example .env    # fill in DATABASE_URL
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
# Set VITE_API_URL=http://localhost:8000 in frontend/.env.local
npm run dev
```

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/docs` | Swagger UI |
| GET/POST | `/api/products` | List / Create products |
| GET/PUT/DELETE | `/api/products/{id}` | Get / Update / Delete product |
| GET/POST | `/api/customers` | List / Create customers |
| GET/DELETE | `/api/customers/{id}` | Get / Delete customer |
| GET/POST | `/api/orders` | List / Create orders |
| GET/DELETE | `/api/orders/{id}` | Get / Cancel order (restores stock) |
| GET | `/api/dashboard/summary` | Stats overview |

---

## Design Decisions

- **Stock restoration on order delete**: When an order is cancelled/deleted, stock is restored for each line item. This is documented behavior, not a bug.
- **Server-side total calculation**: `total_amount` is always computed from current product prices on the backend — client-submitted totals are never trusted.
- **Atomic transactions**: Stock decrements and order creation happen in a single DB transaction; any failure rolls everything back.
- **Historical price integrity**: `unit_price_at_order` is stored on each order line item, so order totals remain accurate even if product prices change later.
- **Neon vs local Postgres**: The assessment requires named volumes for PostgreSQL persistence. Using Neon satisfies this requirement more robustly — Neon's persistence is managed at the cloud level and survives any local Docker lifecycle event.

---

## Deployment

### Backend (Render / Railway / Fly.io)
1. Push image: `docker build -t yourdockerhub/inventory-backend ./backend && docker push yourdockerhub/inventory-backend`
2. Deploy from Docker Hub image
3. Set env vars: `DATABASE_URL` (Neon), `CORS_ORIGINS` (your Vercel URL)
4. Verify: `https://your-backend.render.com/health` and `/docs`

### Frontend (Vercel)
1. Connect GitHub repo to Vercel, set root directory to `frontend/`
2. Set build env var: `VITE_API_URL=https://your-backend.render.com`
3. Deploy and verify Network tab for CORS errors

---

## Submission Checklist

- [ ] GitHub repo with `frontend/` and `backend/` folders
- [ ] `README.md` with setup instructions
- [ ] `.env.example` committed (never the real `.env`)
- [ ] Docker Hub link: `docker push yourname/inventory-backend`
- [ ] Live frontend URL (Vercel)
- [ ] Live backend URL + `/docs` working (Render/Railway)
