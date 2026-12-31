from fastapi import HTTPException, status

from app.models.user import User, UserRole
from app.models.seller import Seller

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)


class AuthService:

    def __init__(self, auth_repository, seller_repository):
        self.auth_repository = auth_repository
        self.seller_repository = seller_repository

    async def register_seller(self, data):
        existing_user = await self.auth_repository.get_by_email(data.email)

        if existing_user:
            raise HTTPException(status_code=409, detail="Email already registered")

        session = self.auth_repository.session

        try:
            user = User(
                name=data.name,
                email=data.email,
                password_hash=hash_password(data.password),
                role=UserRole.SELLER,
                is_active=True
            )

            session.add(user)
            await session.flush()

            seller = Seller(
                user_id=user.id,
                business_name=data.business_name
            )

            session.add(seller)

            await session.commit()
            await session.refresh(user)
            return user

        except Exception:
            await session.rollback()
            raise


    async def login(self, data):

        user = await self.auth_repository.get_by_email(data.email)

        if not user or not verify_password(
            data.password,
            user.password_hash
        ):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
                headers={"WWW-Authenticate": "Bearer"}
            )

        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Account is inactive"
            )

        token = create_access_token(
            user_id=user.id,
            role=user.role.value
        )

        return {
            "access_token": token,
            "token_type": "bearer",
            "user": user
        }

    async def get_current_user(self, user_id: int):
        user = await self.auth_repository.get_by_id(user_id)

        if not user:
            raise HTTPException(
                status_code=401,
                detail="User not found"
            )

        if not user.is_active:
            raise HTTPException(
                status_code=403,
                detail="Account is inactive"
            )

        return user