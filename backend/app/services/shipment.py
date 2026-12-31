from uuid import uuid4

from fastapi import HTTPException

from app.models.shipment import Shipment, ShipmentStatus
from app.models.shipment_tracking import ShipmentTracking


class ShipmentService:

    def __init__(
        self,
        repository,
        customer_repository,
        partner_repository,
        tracking_repository
    ):
        self.repository = repository
        self.customer_repository = customer_repository
        self.partner_repository = partner_repository
        self.tracking_repository = tracking_repository

    async def create_shipment(self, data, seller_id: int, user_id: int):

        customer = await self.customer_repository.get_by_id(
            data.customer_id,
            seller_id
        )

        if not customer:
            raise HTTPException(404, "Customer not found")

        shipment = Shipment(
            tracking_number=f"SHP-{uuid4().hex[:12].upper()}",
            seller_id=seller_id,
            customer_id=data.customer_id,
            content=data.content,
            weight=data.weight,
            destination=data.destination,
            estimated_delivery=data.estimated_delivery,
            status=ShipmentStatus.PLACED
        )

        session = self.repository.session

        try:
            session.add(shipment)
            await session.flush()

            tracking = ShipmentTracking(
                shipment_id=shipment.id,
                status=ShipmentStatus.PLACED.value,
                description="Shipment created",
                updated_by_user_id=user_id
            )

            session.add(tracking)
            await session.commit()
            await session.refresh(shipment)

            return shipment

        except Exception:
            await session.rollback()
            raise

    async def get_all(self, seller_id, page=1, limit=10, status=None):
        if page < 1 or limit < 1 or limit > 100:
            raise HTTPException(400, "Invalid pagination values")

        return await self.repository.get_all(
            seller_id,
            page,
            limit,
            status
        )

    async def get_shipment(self, shipment_id, seller_id):
        shipment = await self.repository.get_by_id(
            shipment_id,
            seller_id
        )

        if not shipment:
            raise HTTPException(404, "Shipment not found")

        return shipment

    async def update_shipment(self, shipment_id, seller_id, data):
        shipment = await self.get_shipment(shipment_id, seller_id)

        if shipment.status in (
            ShipmentStatus.DELIVERED,
            ShipmentStatus.CANCELLED
        ):
            raise HTTPException(409, "Shipment cannot be modified")

        updates = data.model_dump(
            exclude_unset=True,
            exclude_none=True
        )

        if "customer_id" in updates:
            customer = await self.customer_repository.get_by_id(
                updates["customer_id"],
                seller_id
            )

            if not customer:
                raise HTTPException(404, "Customer not found")

        for key, value in updates.items():
            setattr(shipment, key, value)

        return await self.repository.update(shipment)

    async def assign_partner(
        self,
        shipment_id,
        seller_id,
        partner_id,
        user_id
    ):
        shipment = await self.get_shipment(shipment_id, seller_id)

        partner = await self.partner_repository.get_by_id(
            partner_id,
            seller_id
        )

        if not partner:
            raise HTTPException(404, "Delivery partner not found")

        if not partner.user.is_active:
            raise HTTPException(400, "Delivery partner is inactive")

        shipment.delivery_partner_id = partner.id

        await self.repository.session.flush()

        tracking = ShipmentTracking(
            shipment_id=shipment.id,
            status=shipment.status.value,
            description="Delivery partner assigned",
            updated_by_user_id=user_id
        )

        self.repository.session.add(tracking)

        await self.repository.session.commit()
        await self.repository.session.refresh(shipment)

        return shipment

    async def update_status(
        self,
        shipment,
        new_status,
        user_id,
        description=None,
        location=None
    ):
        allowed_transitions = {
            ShipmentStatus.PLACED: [
                ShipmentStatus.CONFIRMED,
                ShipmentStatus.CANCELLED
            ],
            ShipmentStatus.CONFIRMED: [
                ShipmentStatus.PICKED_UP,
                ShipmentStatus.CANCELLED
            ],
            ShipmentStatus.PICKED_UP: [
                ShipmentStatus.IN_TRANSIT
            ],
            ShipmentStatus.IN_TRANSIT: [
                ShipmentStatus.OUT_FOR_DELIVERY
            ],
            ShipmentStatus.OUT_FOR_DELIVERY: [
                ShipmentStatus.DELIVERED,
                ShipmentStatus.FAILED
            ],
            ShipmentStatus.FAILED: [
                ShipmentStatus.OUT_FOR_DELIVERY
            ]
        }

        if new_status not in allowed_transitions.get(shipment.status, []):
            raise HTTPException(409, "Invalid shipment status transition")

        shipment.status = new_status

        session = self.repository.session

        tracking = ShipmentTracking(
            shipment_id=shipment.id,
            status=new_status.value,
            description=description,
            location=location,
            updated_by_user_id=user_id
        )

        session.add(tracking)
        await session.commit()
        await session.refresh(shipment)

        return shipment

    async def get_customer_shipments(self, customer_id: int):
        return await self.repository.get_customer_shipments(customer_id)

    async def get_partner_shipments(self, partner_id: int):
        return await self.repository.get_partner_shipments(partner_id)

    async def get_customer_shipment(self, shipment_id, customer_id):
        shipment = await self.repository.get_by_id_for_customer(
            shipment_id,
            customer_id
        )

        if not shipment:
            raise HTTPException(404, "Shipment not found")

        return shipment

    async def get_partner_shipment(self, shipment_id, partner_id):
        shipment = await self.repository.get_by_id_for_partner(
            shipment_id,
            partner_id
        )

        if not shipment:
            raise HTTPException(404, "Shipment not found")

        return shipment