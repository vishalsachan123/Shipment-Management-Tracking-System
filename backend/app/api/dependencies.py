
# from typing import Annotated

# from fastapi import Depends, HTTPException
# from sqlalchemy.ext.asyncio import AsyncSession

# from app.database.session import get_session
# from app.database.redis import is_jti_blacklisted
# from app.services.shipment import ShipmentService
# from app.services.seller import SellerService
# from app.core.security import oauth2_scheme, decode_access_token
# from app.models.models import Seller

# # Database session dependency--------------------------------------------
# SessionDep = Annotated[
#     AsyncSession,
#     Depends(get_session)
# ]


# # Shipment service dependency----------------------------------------------
# def get_shipment_service(
#     session: SessionDep
# ) -> ShipmentService:

#     return ShipmentService(session)

# ShipmentServiceDep = Annotated[
#     ShipmentService,
#     Depends(get_shipment_service)
# ]

# # Seller service dependency-----------------------------------------------------

# def get_seller_service(
#         session: SessionDep
# ) -> SellerService:
#     return SellerService(session)

# SellerServiceDep = Annotated[
#     SellerService,
#     Depends(get_seller_service)
# ]



# #get current seller dependency -------------------------------------------------------
# TokenDep = Annotated[str, Depends(oauth2_scheme)]

# async def get_access_token_data(token: TokenDep):
#     data = decode_access_token(token)
#     if data is None or await is_jti_blacklisted(data["jti"]):
#         raise HTTPException(
#             status_code=401,
#             detail="Invalid Access token"
#         )
#     return data

# TokenDataDep = Annotated[dict, Depends(get_access_token_data)]

# async def get_current_seller(token_data: TokenDataDep, service: SellerServiceDep):
#     seller = await service.get_Seller_by_id(token_data["user"]["id"])
#     return seller

# ActiveSellerDep = Annotated[Seller, Depends(get_current_seller)]









