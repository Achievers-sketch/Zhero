# Zhero

**Intelligent Digital Twin & Evidence-Verified AI for Medical Equipment Maintenance**

Zhero is a public-facing intelligent maintenance platform being developed to help biomedical and clinical engineering teams organise medical equipment, access technical knowledge, manage maintenance cases, monitor equipment status, and coordinate maintenance workflows.

The platform is designed for multiple equipment categories through a shared equipment model and equipment-specific profiles. Its AI features support engineering decisions with traceable evidence—not replace qualified professionals, manufacturer procedures, or safety checks.

## Project status

**Foundation scaffold created.** The initial FastAPI backend and Next.js frontend are in the repository. Equipment registry API foundations and the public landing page have been started. Local execution and integration testing remain to be completed on a developer machine.

## Repository structure

```text
zhero/
├── backend/
│   ├── app/
│   │   ├── api/routes/       # Health and equipment endpoints
│   │   ├── core/             # Application configuration
│   │   ├── db/               # SQLAlchemy engine and sessions
│   │   ├── models/           # Database models
│   │   ├── schemas/          # API validation schemas
│   │   └── main.py           # FastAPI application
│   ├── tests/
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── app/                  # Next.js App Router pages and styles
│   ├── package.json
│   └── tsconfig.json
├── docs/
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
└── .gitignore
```

## Technology direction

- **Web:** Next.js, TypeScript, React
- **API:** Python, FastAPI, Pydantic
- **Data:** SQLAlchemy; SQLite for initial local development, PostgreSQL for the planned deployed platform
- **AI:** replaceable LLM and embedding provider integrations; retrieval-augmented generation (RAG)
- **Automation:** n8n through authenticated API/webhook integrations
- **Visualisation:** Recharts or equivalent

## Local development

### Backend

Use Python 3.12 or newer.

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

API: http://localhost:8000  
Interactive API documentation: http://localhost:8000/docs  
Health check: http://localhost:8000/health

The initial development configuration uses SQLite and creates the local development tables on startup. This is a convenience for the foundation stage; production database changes will use migrations and PostgreSQL.

### Frontend

Use Node.js 20.9 or newer.

```powershell
cd frontend
npm install
npm run dev
```

Web app: http://localhost:3000

Run the frontend and backend in separate terminals.

## Documentation and project tracking

- [System architecture](docs/ARCHITECTURE.md)
- [Build roadmap and working checklist](docs/ROADMAP.md)

The roadmap is the implementation source of truth. Follow its phases in order and update the checklist as work is completed. Use GitHub Issues for individual tasks and a GitHub Project board to track Backlog → Ready → In progress → Review → Done.

## Safety and scope

Zhero is a maintenance decision-support and workflow platform. It will not autonomously control clinical equipment or authorise safety-critical actions. Synthetic telemetry will be clearly labelled and will not be presented as live device readings. AI-generated technical guidance should include source references and limitations; qualified engineers remain responsible for review and decisions.

## Security

Never commit API keys, tokens, database URLs, or other secrets. Use environment variables and keep local secrets in untracked `.env` files. Uploaded manuals and maintenance records must be access-controlled before public deployment.
