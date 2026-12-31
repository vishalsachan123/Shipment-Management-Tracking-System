from fastapi import HTTPException


class SellerService:

    def __init__(self, repository):
        self.repository = repository

    async def get_seller_by_user_id(self, user_id: int):
        seller = await self.repository.get_by_user_id(user_id)

        if not seller:
            raise HTTPException(
                status_code=404,
                detail="Seller profile not found"
            )

        return seller