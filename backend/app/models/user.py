# models/user.py

from datetime import datetime, timezone
from enum import Enum

from sqlmodel import SQLModel, Field, Relationship


class UserRole(str, Enum):
    SELLER = "seller"
    CUSTOMER = "customer"
    DELIVERY_PARTNER = "delivery_partner"


class User(SQLModel, table=True):
    __tablename__ = "users"

    id: int | None = Field(default=None, primary_key=True)

    name: str = Field(max_length=100)
    email: str = Field(unique=True, index=True, max_length=255)
    password_hash: str

    role: UserRole = Field(index=True)
    is_active: bool = Field(default=True)

    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc)
    )

    seller: "Seller" = Relationship(back_populates="user")
    customer: "Customer" = Relationship(back_populates="user")
    delivery_partner: "DeliveryPartner" = Relationship(
        back_populates="user"
    )