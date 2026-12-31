# models/shipment_tracking.py

from datetime import datetime, timezone

from sqlmodel import SQLModel, Field, Relationship


class ShipmentTracking(SQLModel, table=True):
    __tablename__ = "shipment_tracking"

    id: int | None = Field(default=None, primary_key=True)

    shipment_id: int = Field(
        foreign_key="shipments.id",
        index=True
    )

    status: str = Field(max_length=50)
    description: str | None = None
    location: str | None = None

    updated_by_user_id: int | None = Field(
        default=None,
        foreign_key="users.id"
    )

    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc)
    )

    shipment: "Shipment" = Relationship(
        back_populates="tracking_events"
    )