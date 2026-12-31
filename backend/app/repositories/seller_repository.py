from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.models.seller import Seller
from app.schemas.auth import SellerRegister


class SellerRepository:

    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_email(self, email: str):

        statement = select(Seller).where(
            Seller.email == email
        )

        result = await self.session.execute(statement)

        return result.scalars().first()

    async def get_by_id(self, seller_id: int):

        return await self.session.get(Seller, seller_id)

    async def create(self, data: SellerRegister, password_hash: str):

        seller = Seller(
            name=data.name,
            email=data.email,
            password_hash=password_hash
        )

        self.session.add(seller)

        await self.session.commit()
        await self.session.refresh(seller)

        return seller