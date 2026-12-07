# Zhero API

## Local setup

Use Python 3.12 or newer.

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

The API runs at http://localhost:8000. Open http://localhost:8000/docs for interactive API documentation. Health check: http://localhost:8000/health.

Equipment endpoints use the `/api/v1` prefix. The initial local setup uses SQLite. Database migrations and PostgreSQL configuration are the next foundation tasks. Do not use the development SQLite database for production.
