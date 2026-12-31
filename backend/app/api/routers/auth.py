from fastapi import APIRouter, status, Depends


from fastapi.security import OAuth2PasswordRequestForm

from app.dependencies.auth import AuthServiceDep, CurrentUserDep
from app.schemas.auth import (
    RegisterSeller,
    LoginRequest,
    TokenResponse,
    UserRead
)


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post(
    "/register/seller",
    status_code=status.HTTP_201_CREATED
)
async def register_seller(
    data: RegisterSeller,
    service: AuthServiceDep
):
    return await service.register_seller(data)


@router.post("/login", response_model=TokenResponse)
async def login(
    data: LoginRequest,
    service: AuthServiceDep
):
    return await service.login(data)


@router.post("/token", response_model=TokenResponse)
async def login_for_access_token(
    form_data: OAuth2PasswordRequestForm = Depends(),
    service: AuthServiceDep = None
):
    data = LoginRequest(
        email=form_data.username,
        password=form_data.password
    )

    return await service.login(data)



@router.get("/me", response_model=UserRead)
async def get_me(user: CurrentUserDep):
    return user