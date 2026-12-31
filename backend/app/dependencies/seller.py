from typing import Annotated

from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.session import get_session

from app.repositories.seller_repository import SellerRepository
from app.services.seller_service import SellerService


SessionDep = Annotated[
    AsyncSession,
    Depends(get_session)
]


def get_seller_repository(session: SessionDep):

    return SellerRepository(session)


SellerRepositoryDep = Annotated[
    SellerRepository,
    Depends(get_seller_repository)
]


def get_seller_service(
    repository: SellerRepositoryDep
):

    return SellerService(repository)


SellerServiceDep = Annotated[
    SellerService,
    Depends(get_seller_service)
]