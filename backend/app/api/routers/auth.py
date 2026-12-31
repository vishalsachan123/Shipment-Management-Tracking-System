from fastapi import APIRouter, status

from app.schemas.auth import (
    SellerRegister,
    SellerLogin,
    SellerRead,
    TokenResponse
)

from app.dependencies.seller import SellerServiceDep
from app.dependencies.auth import ActiveSellerDep


from fastapi.security import OAuth2PasswordRequestForm
from fastapi import Depends
from typing import Annotated

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post(
    "/register",
    response_model=SellerRead,
    status_code=status.HTTP_201_CREATED
)
async def register(
    data: SellerRegister,
    service: SellerServiceDep
):

    seller = await service.register(data)

    return seller


@router.post(
    "/token",
    response_model=TokenResponse
)
async def login_for_swagger(
    data: Annotated[
        OAuth2PasswordRequestForm,
        Depends()
    ],
    service: SellerServiceDep
):
    token = await service.login(
        data.username,
        data.password
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }


@router.post(
    "/login",
    response_model=TokenResponse
)
async def login(
    data: SellerLogin,
    service: SellerServiceDep
):
    token = await service.login(
        data.email,
        data.password
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }


@router.get(
    "/me",
    response_model=SellerRead
)
async def get_profile(
    seller: ActiveSellerDep
):

    return seller