from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import equipment, health
from app.core.config import settings
from app.db.session import Base, engine
from app.models import Equipment  # noqa: F401 — registers the model with SQLAlchemy


@asynccontextmanager
async def lifespan(_: FastAPI):
    # Convenience for local development only. Production will use Alembic migrations.
    if settings.app_environment == "development":
        Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description="Intelligent medical equipment maintenance platform API.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(equipment.router, prefix=settings.api_v1_prefix)
