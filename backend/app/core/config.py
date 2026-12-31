from pydantic_settings import BaseSettings, SettingsConfigDict


_model_config = SettingsConfigDict(
        env_file="./.env",
        env_ignore_empty=True,
        extra="ignore"
    )

class DBSettings(BaseSettings):
    # keep names same as env
    DB_HOST: str
    DB_PORT: int
    DB_USER: str
    DB_PASSWORD: str
    DB_NAME: str

    REDIS_HOST:str
    RESDIS_PORT:str

    model_config = _model_config

    @property
    def POSTGRES_URL(self):
        return f"postgresql+asyncpg://{self.DB_USER}:{self.DB_PASSWORD}@{self.DB_HOST}:{self.DB_PORT}/{self.DB_NAME}"



class SecuritySettings(BaseSettings):
    
    JWT_SECRET:str
    JWT_ALGORITHM:str
    ACCESS_TOKEN_EXPIRE_MINUTES:int
    model_config = _model_config



db_settings = DBSettings()
security_settings = SecuritySettings()

