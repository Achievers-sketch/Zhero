from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    app_name: str = "Zhero API"
    app_environment: str = "development"
    api_v1_prefix: str = "/api/v1"
    database_url: str = "sqlite:///./zhero.db"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
