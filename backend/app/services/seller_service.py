from fastapi import HTTPException

from app.schemas.auth import SellerRegister

from app.repositories.seller_repository import SellerRepository

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)


class SellerService:

    def __init__(self, repository: SellerRepository):
        self.repository = repository

    async def register(self, data: SellerRegister):

        existing_seller = await self.repository.get_by_email(
            data.email
        )

        if existing_seller:
            raise HTTPException(
                status_code=409,
                detail="Email already registered"
            )

        password_hash = hash_password(data.password)

        seller = await self.repository.create(
            data,
            password_hash
        )

        return seller

    async def login(self, email: str, password: str):

        seller = await self.repository.get_by_email(email)

        if not seller:
            raise HTTPException(
                status_code=401,
                detail="Invalid email or password"
            )

        if not seller.is_active:
            raise HTTPException(
                status_code=403,
                detail="Account is inactive"
            )

        if not verify_password(
            password,
            seller.password_hash
        ):
            raise HTTPException(
                status_code=401,
                detail="Invalid email or password"
            )

        token = create_access_token(seller.id)

        return token

    async def get_seller_by_id(self, seller_id: int):

        seller = await self.repository.get_by_id(seller_id)

        if not seller:
            raise HTTPException(
                status_code=404,
                detail="Seller not found"
            )

        return seller



