from datetime import datetime
from pydantic import BaseModel, EmailStr, Field


class SellerRegister(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class SellerLogin(BaseModel):
    email: EmailStr
    password: str


class SellerRead(BaseModel):
    id: int
    name: str
    email: EmailStr
    is_active: bool
    created_at: datetime


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"