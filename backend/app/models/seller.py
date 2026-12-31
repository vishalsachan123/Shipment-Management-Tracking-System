# models/seller.py

from sqlmodel import SQLModel, Field, Relationship


class Seller(SQLModel, table=True):
    __tablename__ = "sellers"

    id: int | None = Field(default=None, primary_key=True)

    business_name: str = Field(max_length=150)

    user_id: int = Field(
        foreign_key="users.id",
        unique=True,
        index=True
    )

    user: "User" = Relationship(back_populates="seller")

    customers: list["Customer"] = Relationship(
        back_populates="seller"
    )

    delivery_partners: list["DeliveryPartner"] = Relationship(
        back_populates="seller"
    )

    shipments: list["Shipment"] = Relationship(
        back_populates="seller"
    )