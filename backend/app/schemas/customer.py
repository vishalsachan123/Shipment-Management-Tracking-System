# schemas/customer.py

from pydantic import BaseModel, EmailStr, Field, ConfigDict


class CustomerCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(min_length=10, max_length=15)
    address: str
    city: str
    state: str
    postal_code: str
    country: str = "India"
    password: str = Field(min_length=8)


class CustomerUpdate(BaseModel):
    # name: str | None = None
    phone: str | None = None
    address: str | None = None
    city: str | None = None
    state: str | None = None
    postal_code: str | None = None
    country: str | None = None


class CustomerRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    seller_id: int
    name: str
    email: EmailStr
    phone: str
    address: str
    city: str
    state: str
    postal_code: str
    country: str