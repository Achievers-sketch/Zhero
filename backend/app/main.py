from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import equipment, health
from app.core.config import settings

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description="Intelligent medical equipment maintenance platform API.",
)

# Local frontend development origin. Configure explicitly for deployment.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(equipment.router, prefix=settings.api_v1_prefix)
