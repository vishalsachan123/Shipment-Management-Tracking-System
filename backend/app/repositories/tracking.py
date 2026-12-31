from sqlmodel import select

from app.models.shipment_tracking import ShipmentTracking


class TrackingRepository:

    def __init__(self, session):
        self.session = session

    async def create(self, tracking: ShipmentTracking):
        self.session.add(tracking)
        await self.session.commit()
        await self.session.refresh(tracking)
        return tracking

    async def get_by_shipment_id(self, shipment_id: int):
        statement = (
            select(ShipmentTracking)
            .where(ShipmentTracking.shipment_id == shipment_id)
            .order_by(ShipmentTracking.created_at.asc())
        )

        result = await self.session.execute(statement)
        return result.scalars().all()