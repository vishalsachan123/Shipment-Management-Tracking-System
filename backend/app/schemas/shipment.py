# schemas/shipment.py

from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict

from app.models.shipment import ShipmentStatus


class ShipmentCreate(BaseModel):
    customer_id: int
    content: str = Field(min_length=2, max_length=200)
    weight: float = Field(gt=0, le=25)
    destination: str
    estimated_delivery: datetime | None = None


class ShipmentUpdate(BaseModel):
    content: str | None = None
    weight: float | None = Field(default=None, gt=0, le=25)
    destination: str | None = None
    estimated_delivery: datetime | None = None


class ShipmentAssignPartner(BaseModel):
    delivery_partner_id: int




class ShipmentStatusUpdate(BaseModel):
    status: ShipmentStatus
    description: str | None = None
    location: str | None = None



class ShipmentRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    tracking_number: str
    seller_id: int
    customer_id: int
    delivery_partner_id: int | None
    content: str
    weight: float
    destination: str
    status: ShipmentStatus
    estimated_delivery: datetime | None
    created_at: datetime