from sqlmodel import select

from app.models.seller import Seller


class SellerRepository:

    def __init__(self, session):
        self.session = session

    async def get_by_user_id(self, user_id: int):
        statement = select(Seller).where(
            Seller.user_id == user_id
        )

        result = await self.session.execute(statement)
        return result.scalar_one_or_none()

    async def get_by_id(self, seller_id: int):
        return await self.session.get(Seller, seller_id)

    async def create(self, seller: Seller):
        self.session.add(seller)
        await self.session.flush()
        return seller