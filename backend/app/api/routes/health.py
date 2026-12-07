from fastapi import APIRouter

router = APIRouter(tags=["Health"])


@router.get("/health")
def health_check() -> dict[str, str]:
    """Basic service liveness check."""
    return {"status": "ok", "service": "zhero-api"}
