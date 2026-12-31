# from sqlalchemy.ext.asyncio import AsyncSession
# from app.repositories.seller import SellerRepository
# from app.schemas.seller import SellerCreate
# from app.models.models import Seller
# from app.core.security import hash_password, verify_password, create_access_token, decode_access_token
# from sqlmodel import select
# from fastapi import HTTPException


# class SellerService:
#     def __init__(self, session: AsyncSession):
#         self.session = session
#         self.repository = SellerRepository(session)

#     # Register User
#     async def signup(self, data: SellerCreate)->Seller:
#         seller = Seller(**data.model_dump(exclude=["password"]), password_hash= hash_password(data.password))
#         seller = await self.repository.create(seller)
#         await self.session.commit()
#         await self.session.refresh(seller)
#         return seller

#     async def token(self, email: str, password: str)-> str:
#         #validate credentials
#         statement = select(Seller).where(Seller.email == email)
#         result = await self.session.execute(statement)
#         seller = result.scalar()
#         if seller is None or not verify_password(password, seller.password_hash):
#             raise HTTPException(
#                 status_code=404,
#                 detail="Email or Password is incorrect."
#             )
#         # now the seller is verified
#         data = {"user": {
#             "id" : seller.id,
#             "name" : seller.name,
#             "email": seller.email
#         }}
#         token = create_access_token(data)
#         return token

#     async def get_Seller_by_id(self, seller_id: int)->Seller:
#         async with self.session.begin():
#             seller = await self.repository.get_by_id(seller_id)
#         return seller






        
        



        