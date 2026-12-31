from datetime import datetime, timezone
from typing import Optional

from sqlmodel import SQLModel, Field


class Seller(SQLModel, table=True):
    __tablename__ = "sellers"

    id: Optional[int] = Field(default=None, primary_key=True)

    name: str = Field(index=True, max_length=100)

    email: str = Field(
        unique=True,
        index=True,
        max_length=255
    )

    password_hash: str

    is_active: bool = Field(default=True)

    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc)
    )