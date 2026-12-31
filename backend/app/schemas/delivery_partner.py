# schemas/delivery_partner.py

from pydantic import BaseModel, EmailStr, Field, ConfigDict


class DeliveryPartnerCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(min_length=10, max_length=15)
    vehicle_number: str | None = None
    password: str = Field(min_length=8)

class DeliveryPartnerUpdate(BaseModel):
    # name: str | None = None
    phone: str | None = None
    vehicle_number: str | None = None
    is_active: bool | None = None


class DeliveryPartnerRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    seller_id: int
    name: str
    email: EmailStr
    phone: str
    vehicle_number: str | None