from fastapi import HTTPException


class TrackingService:

    def __init__(self, tracking_repository, shipment_repository):
        self.tracking_repository = tracking_repository
        self.shipment_repository = shipment_repository

    async def get_public_tracking(self, tracking_number: str):
        shipment = await self.shipment_repository.get_by_tracking_number(
            tracking_number
        )

        if not shipment:
            raise HTTPException(404, "Tracking number not found")

        events = await self.tracking_repository.get_by_shipment_id(
            shipment.id
        )

        return {
            "tracking_number": shipment.tracking_number,
            "status": shipment.status,
            "estimated_delivery": shipment.estimated_delivery,
            "tracking_events": events
        }

    async def get_shipment_tracking(self, shipment_id: int):
        return await self.tracking_repository.get_by_shipment_id(
            shipment_id
        )