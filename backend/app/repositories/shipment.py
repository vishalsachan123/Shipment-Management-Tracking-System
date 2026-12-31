from sqlmodel import select

from app.models.shipment import Shipment


class ShipmentRepository:

    def __init__(self, session):
        self.session = session

    async def create(self, shipment: Shipment):
        self.session.add(shipment)
        await self.session.commit()
        await self.session.refresh(shipment)
        return shipment

    async def get_all(
        self,
        seller_id: int,
        page: int = 1,
        limit: int = 10,
        status=None
    ):
        statement = select(Shipment).where(
            Shipment.seller_id == seller_id
        )

        if status:
            statement = statement.where(
                Shipment.status == status
            )

        statement = (
            statement
            .order_by(Shipment.created_at.desc())
            .offset((page - 1) * limit)
            .limit(limit)
        )

        result = await self.session.execute(statement)
        return result.scalars().all()

    async def get_by_id(self, shipment_id: int, seller_id: int):
        statement = select(Shipment).where(
            Shipment.id == shipment_id,
            Shipment.seller_id == seller_id
        )

        result = await self.session.execute(statement)
        return result.scalar_one_or_none()

    async def get_by_tracking_number(self, tracking_number: str):
        statement = select(Shipment).where(
            Shipment.tracking_number == tracking_number
        )

        result = await self.session.execute(statement)
        return result.scalar_one_or_none()

    async def get_customer_shipments(self, customer_id: int):
        statement = (
            select(Shipment)
            .where(Shipment.customer_id == customer_id)
            .order_by(Shipment.created_at.desc())
        )

        result = await self.session.execute(statement)
        return result.scalars().all()

    async def get_partner_shipments(self, partner_id: int):
        statement = (
            select(Shipment)
            .where(Shipment.delivery_partner_id == partner_id)
            .order_by(Shipment.created_at.desc())
        )

        result = await self.session.execute(statement)
        return result.scalars().all()

    async def get_by_id_for_customer(
        self,
        shipment_id: int,
        customer_id: int
    ):
        statement = select(Shipment).where(
            Shipment.id == shipment_id,
            Shipment.customer_id == customer_id
        )

        result = await self.session.execute(statement)
        return result.scalar_one_or_none()

    async def get_by_id_for_partner(
        self,
        shipment_id: int,
        partner_id: int
    ):
        statement = select(Shipment).where(
            Shipment.id == shipment_id,
            Shipment.delivery_partner_id == partner_id
        )

        result = await self.session.execute(statement)
        return result.scalar_one_or_none()

    async def update(self, shipment: Shipment):
        await self.session.commit()
        await self.session.refresh(shipment)
        return shipment