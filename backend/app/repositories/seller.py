
# from sqlalchemy.ext.asyncio import AsyncSession
# from sqlmodel import select

# from app.models.models import Seller


# class SellerRepository:

#     def __init__(self, session: AsyncSession):
#         self.session = session

#     # Get all shipments
#     async def get_all(self) -> list[Seller]:
#         statement = select(Seller)
#         results = await self.session.execute(statement)
#         return list(results.scalars().all())

#     # Get shipment by ID
#     async def get_by_id(self, seller_id: int) -> Seller | None:
#         return await self.session.get(Seller, seller_id)

#     # Create shipment
#     async def create(self, seller: Seller) -> Seller:
#         self.session.add(seller)
#         return seller

#     # Delete shipment
#     async def delete(self, seller: Seller) -> None:
#         await self.session.delete(seller)
