from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from app.database.session import SessionDep
from app.core.security import decode_access_token
from app.models.user import User, UserRole

from app.repositories.auth import AuthRepository
from app.repositories.seller import SellerRepository

from app.services.auth import AuthService


oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/auth/token"
)

TokenDep = Annotated[str, Depends(oauth2_scheme)]


def get_auth_service(session: SessionDep):
    auth_repository = AuthRepository(session)
    seller_repository = SellerRepository(session)

    return AuthService(
        auth_repository,
        seller_repository
    )


AuthServiceDep = Annotated[
    AuthService,
    Depends(get_auth_service)
]


async def get_current_user(
    token: TokenDep,
    service: AuthServiceDep
):
    payload = decode_access_token(token)

    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"}
        )

    user = await service.get_current_user(payload["user_id"])

    if user.role.value != payload["role"]:
        raise HTTPException(
            status_code=401,
            detail="Invalid token role"
        )

    return user


CurrentUserDep = Annotated[
    User,
    Depends(get_current_user)
]


def require_role(required_role: UserRole):
    async def role_checker(user: CurrentUserDep):
        if user.role != required_role:
            raise HTTPException(
                status_code=403,
                detail="You do not have permission to access this resource"
            )

        return user

    return role_checker


ActiveSellerUserDep = Annotated[
    User,
    Depends(require_role(UserRole.SELLER))
]

ActiveCustomerUserDep = Annotated[
    User,
    Depends(require_role(UserRole.CUSTOMER))
]

ActiveDeliveryPartnerUserDep = Annotated[
    User,
    Depends(require_role(UserRole.DELIVERY_PARTNER))
]