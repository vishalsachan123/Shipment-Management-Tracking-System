from fastapi import HTTPException

from app.models.user import User, UserRole
from app.models.delivery_partner import DeliveryPartner
from app.core.security import hash_password


class DeliveryPartnerService:

    def __init__(self, repository, auth_repository):
        self.repository = repository
        self.auth_repository = auth_repository

    async def create_partner(self, data, seller_id: int):

        existing = await self.auth_repository.get_by_email(data.email)

        if existing:
            raise HTTPException(409, "Email already registered")

        session = self.auth_repository.session

        try:
            user = User(
                name=data.name,
                email=data.email,
                password_hash=hash_password(data.password),
                role=UserRole.DELIVERY_PARTNER,
                is_active=True
            )

            session.add(user)
            await session.flush()

            partner = DeliveryPartner(
                user_id=user.id,
                seller_id=seller_id,
                phone=data.phone,
                vehicle_number=data.vehicle_number
            )

            session.add(partner)
            await session.commit()
            await session.refresh(partner)

            return partner

        except Exception:
            await session.rollback()
            raise

    async def get_all(self, seller_id: int):
        return await self.repository.get_all(seller_id)

    async def get_partner(self, partner_id: int, seller_id: int):
        partner = await self.repository.get_by_id(
            partner_id,
            seller_id
        )

        if not partner:
            raise HTTPException(404, "Delivery partner not found")

        return partner

    async def update_partner(self, partner_id, seller_id, data):
        partner = await self.get_partner(partner_id, seller_id)

        updates = data.model_dump(
            exclude_unset=True,
            exclude_none=True
        )

        for key in ("name", "is_active"):
            if key in updates:
                setattr(partner.user, key, updates.pop(key))

        for key, value in updates.items():
            setattr(partner, key, value)

        await self.repository.session.commit()
        await self.repository.session.refresh(partner)

        return partner

    async def deactivate_partner(self, partner_id, seller_id):
        partner = await self.get_partner(partner_id, seller_id)

        partner.user.is_active = False

        await self.repository.session.commit()

        return {"message": "Delivery partner deactivated"}