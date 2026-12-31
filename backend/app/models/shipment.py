# models/shipment.py

from datetime import datetime, timezone
from enum import Enum

from sqlmodel import SQLModel, Field, Relationship


class ShipmentStatus(str, Enum):
    PLACED = "placed"
    CONFIRMED = "confirmed"
    PICKED_UP = "picked_up"
    IN_TRANSIT = "in_transit"
    OUT_FOR_DELIVERY = "out_for_delivery"
    DELIVERED = "delivered"
    FAILED = "failed"
    CANCELLED = "cancelled"


class Shipment(SQLModel, table=True):
    __tablename__ = "shipments"

    id: int | None = Field(default=None, primary_key=True)

    tracking_number: str = Field(
        unique=True,
        index=True,
        max_length=50
    )

    content: str = Field(max_length=200)
    weight: float = Field(gt=0, le=25)
    destination: str

    status: ShipmentStatus = Field(
        default=ShipmentStatus.PLACED
    )

    estimated_delivery: datetime | None = None

    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc)
    )

    seller_id: int = Field(foreign_key="sellers.id", index=True)
    customer_id: int = Field(foreign_key="customers.id", index=True)

    delivery_partner_id: int | None = Field(
        default=None,
        foreign_key="delivery_partners.id",
        index=True
    )

    seller: "Seller" = Relationship(back_populates="shipments")
    customer: "Customer" = Relationship(back_populates="shipments")

    delivery_partner: "DeliveryPartner" = Relationship(
        back_populates="shipments"
    )

    tracking_events: list["ShipmentTracking"] = Relationship(
        back_populates="shipment"
    )