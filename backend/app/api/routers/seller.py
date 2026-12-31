from fastapi import APIRouter

from app.dependencies.seller import ActiveSellerDep


router = APIRouter(
    prefix="/seller",
    tags=["Seller"]
)


@router.get("/profile")
async def get_seller_profile(seller: ActiveSellerDep):
    return seller