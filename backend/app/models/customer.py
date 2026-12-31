# models/customer.py

from sqlmodel import SQLModel, Field, Relationship


class Customer(SQLModel, table=True):
    __tablename__ = "customers"

    id: int | None = Field(default=None, primary_key=True)

    phone: str = Field(max_length=15)
    address: str
    city: str
    state: str
    postal_code: str = Field(max_length=10)
    country: str = Field(default="India")

    user_id: int = Field(
        foreign_key="users.id",
        unique=True,
        index=True
    )

    seller_id: int = Field(
        foreign_key="sellers.id",
        index=True
    )

    user: "User" = Relationship(back_populates="customer")
    seller: "Seller" = Relationship(back_populates="customers")

    shipments: list["Shipment"] = Relationship(
        back_populates="customer"
    )