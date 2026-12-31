from sqlmodel import select

from app.models.delivery_partner import DeliveryPartner
from sqlalchemy.orm import selectinload
from sqlmodel import select

class DeliveryPartnerRepository:

    def __init__(self, session):
        self.session = session

    async def create(self, partner: DeliveryPartner):
        self.session.add(partner)
        await self.session.flush()
        return partner

    async def get_all(self, seller_id: int):
        statement = select(DeliveryPartner).where(
            DeliveryPartner.seller_id == seller_id
        )

        result = await self.session.execute(statement)
        return result.scalars().all()

    async def get_by_id(self, partner_id: int, seller_id: int):
        statement = (
            select(DeliveryPartner)
            .where(
                DeliveryPartner.id == partner_id,
                DeliveryPartner.seller_id == seller_id
            )
            .options(selectinload(DeliveryPartner.user))
        )

        result = await self.session.execute(statement)
        return result.scalar_one_or_none()

    async def get_by_user_id(self, user_id: int):
        statement = select(DeliveryPartner).where(
            DeliveryPartner.user_id == user_id
        )

        result = await self.session.execute(statement)
        return result.scalar_one_or_none()

    async def update(self, partner: DeliveryPartner):
        await self.session.commit()
        await self.session.refresh(partner)
        return partner

    async def delete(self, partner: DeliveryPartner):
        await self.session.delete(partner)
        await self.session.commit()