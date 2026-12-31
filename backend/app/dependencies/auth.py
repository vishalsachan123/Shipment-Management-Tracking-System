from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from app.dependencies.seller import SellerServiceDep
from app.core.security import decode_access_token
from app.models.seller import Seller


oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/auth/token"
)


TokenDep = Annotated[
    str,
    Depends(oauth2_scheme)
]


async def get_current_seller(
    token: TokenDep,
    service: SellerServiceDep
):

    seller_id = decode_access_token(token)

    if seller_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"}
        )

    seller = await service.get_seller_by_id(seller_id)

    if not seller.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is inactive"
        )

    return seller


ActiveSellerDep = Annotated[
    Seller,
    Depends(get_current_seller)
]