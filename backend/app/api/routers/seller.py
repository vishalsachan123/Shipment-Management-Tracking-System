# from fastapi import APIRouter, Depends
# from app.schemas.seller import SellerCreate, SellerRead
# # from app.api.dependencies import SellerServiceDep, TokenDataDep, ActiveSellerDep
# # from fastapi.security import OAuth2PasswordRequestForm
# # from app.database.redis import add_jti_to_blacklist, is_jti_blacklisted
# # from typing import Annotated

# router = APIRouter(
#     prefix="/seller",
#     tags=["seller"]
# )

# @router.post("/signup", response_model = SellerRead)
# async def register_seller(data: SellerCreate):
#     # res = await service.signup(data)
#     a = 5
#     return {"status": "healthy"}


# # Login user
# # @router.post("/token")
# # async def login_seller(request_form: Annotated[OAuth2PasswordRequestForm, Depends()], service: SellerServiceDep):
# #     token = await service.token(request_form.username, request_form.password)
# #     return {
# #     "access_token": token,
# #     "token_type": "bearer"
# # }


# # @router.get("/dashboard")
# # async def get_dashboard(seller: ActiveSellerDep):
# #     return {
# #         "dashboard": "here",
# #         "data": seller
# #     }

# # @router.get("/logout")
# # async def logout(token_data: TokenDataDep):
# #     jti = token_data["jti"]
# #     await add_jti_to_blacklist(jti)
# #     return {
# #         "detail" : "Successfully logged out."
# #     }