# models/delivery_partner.py

from sqlmodel import SQLModel, Field, Relationship


class DeliveryPartner(SQLModel, table=True):
    __tablename__ = "delivery_partners"

    id: int | None = Field(default=None, primary_key=True)

    phone: str = Field(max_length=15)
    vehicle_number: str | None = Field(default=None, max_length=30)

    user_id: int = Field(
        foreign_key="users.id",
        unique=True,
        index=True
    )

    seller_id: int = Field(
        foreign_key="sellers.id",
        index=True
    )

    user: "User" = Relationship(
        back_populates="delivery_partner"
    )

    seller: "Seller" = Relationship(
        back_populates="delivery_partners"
    )

    shipments: list["Shipment"] = Relationship(
        back_populates="delivery_partner"
    )