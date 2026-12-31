from sqlmodel import select

from app.models.user import User


class AuthRepository:

    def __init__(self, session):
        self.session = session

    async def get_by_email(self, email: str):
        statement = select(User).where(
            User.email == email
        )

        result = await self.session.execute(statement)
        return result.scalar_one_or_none()

    async def get_by_id(self, user_id: int):
        return await self.session.get(User, user_id)

    async def create(self, user: User):
        self.session.add(user)
        await self.session.commit()
        await self.session.refresh(user)
        return user