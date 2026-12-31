from typing import Annotated

from fastapi import Depends

from app.database.session import SessionDep
from app.dependencies.auth import ActiveSellerUserDep

from app.repositories.seller import SellerRepository
from app.services.seller import SellerService


def get_seller_service(session: SessionDep):
    repository = SellerRepository(session)
    return SellerService(repository)


SellerServiceDep = Annotated[
    SellerService,
    Depends(get_seller_service)
]


async def get_active_seller(
    user: ActiveSellerUserDep,
    service: SellerServiceDep
):
    return await service.get_seller_by_user_id(user.id)


from app.models.seller import Seller

ActiveSellerDep = Annotated[
    Seller,
    Depends(get_active_seller)
]