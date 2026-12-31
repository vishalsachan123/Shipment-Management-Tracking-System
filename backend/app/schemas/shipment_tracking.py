# schemas/shipment_tracking.py

from datetime import datetime
from pydantic import BaseModel, ConfigDict


class ShipmentTrackingRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    shipment_id: int
    status: str
    description: str | None
    location: str | None
    created_at: datetime