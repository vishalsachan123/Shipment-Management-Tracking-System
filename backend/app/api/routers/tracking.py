from fastapi import APIRouter

from app.dependencies.shipment import TrackingServiceDep
from app.dependencies.customer import ActiveCustomerDep
from app.dependencies.delivery_partner import ActiveDeliveryPartnerDep
from app.dependencies.seller import ActiveSellerDep

from app.dependencies.shipment import ShipmentServiceDep


router = APIRouter(
    prefix="/tracking",
    tags=["Tracking"]
)


@router.get("/{tracking_number}")
async def public_tracking(
    tracking_number: str,
    service: TrackingServiceDep
):
    return await service.get_public_tracking(tracking_number)


@router.get("/customer/{shipment_id}")
async def customer_tracking(
    shipment_id: int,
    customer: ActiveCustomerDep,
    shipment_service: ShipmentServiceDep,
    tracking_service: TrackingServiceDep
):
    await shipment_service.get_customer_shipment(
        shipment_id,
        customer.id
    )

    return await tracking_service.get_shipment_tracking(shipment_id)


@router.get("/seller/{shipment_id}")
async def seller_tracking(
    shipment_id: int,
    seller: ActiveSellerDep,
    shipment_service: ShipmentServiceDep,
    tracking_service: TrackingServiceDep
):
    await shipment_service.get_shipment(
        shipment_id,
        seller.id
    )

    return await tracking_service.get_shipment_tracking(shipment_id)


@router.get("/delivery-partner/{shipment_id}")
async def partner_tracking(
    shipment_id: int,
    partner: ActiveDeliveryPartnerDep,
    shipment_service: ShipmentServiceDep,
    tracking_service: TrackingServiceDep
):
    await shipment_service.get_partner_shipment(
        shipment_id,
        partner.id
    )

    return await tracking_service.get_shipment_tracking(shipment_id)