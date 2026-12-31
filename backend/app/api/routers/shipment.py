from fastapi import APIRouter, Query, status

from app.dependencies.seller import ActiveSellerDep
from app.dependencies.auth import (
    ActiveSellerUserDep,
    ActiveCustomerUserDep,
    ActiveDeliveryPartnerUserDep
)
from app.dependencies.customer import ActiveCustomerDep
from app.dependencies.delivery_partner import ActiveDeliveryPartnerDep
from app.dependencies.shipment import ShipmentServiceDep

from app.schemas.shipment import (
    ShipmentCreate,
    ShipmentUpdate,
    ShipmentStatusUpdate,
    ShipmentAssignPartner
)


router = APIRouter(
    prefix="/shipments",
    tags=["Shipments"]
)


# Seller APIs

@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_shipment(
    data: ShipmentCreate,
    seller: ActiveSellerDep,
    user: ActiveSellerUserDep,
    service: ShipmentServiceDep
):
    return await service.create_shipment(
        data,
        seller.id,
        user.id
    )


@router.get("/")
async def get_shipments(
    seller: ActiveSellerDep,
    service: ShipmentServiceDep,
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    shipment_status: str | None = Query(None, alias="status")
):
    return await service.get_all(
        seller.id,
        page,
        limit,
        shipment_status
    )


@router.get("/customer/my-shipments")
async def customer_shipments(
    customer: ActiveCustomerDep,
    service: ShipmentServiceDep
):
    return await service.get_customer_shipments(customer.id)


@router.get("/delivery-partner/my-shipments")
async def partner_shipments(
    partner: ActiveDeliveryPartnerDep,
    service: ShipmentServiceDep
):
    return await service.get_partner_shipments(partner.id)


@router.get("/{shipment_id}")
async def get_shipment(
    shipment_id: int,
    seller: ActiveSellerDep,
    service: ShipmentServiceDep
):
    return await service.get_shipment(shipment_id, seller.id)


@router.patch("/{shipment_id}")
async def update_shipment(
    shipment_id: int,
    data: ShipmentUpdate,
    seller: ActiveSellerDep,
    service: ShipmentServiceDep
):
    return await service.update_shipment(
        shipment_id,
        seller.id,
        data
    )


@router.patch("/{shipment_id}/assign-partner")
async def assign_partner(
    shipment_id: int,
    data: ShipmentAssignPartner,
    seller: ActiveSellerDep,
    user: ActiveSellerUserDep,
    service: ShipmentServiceDep
):
    return await service.assign_partner(
        shipment_id,
        seller.id,
        data.delivery_partner_id,
        user.id
    )


@router.patch("/{shipment_id}/status")
async def seller_update_status(
    shipment_id: int,
    data: ShipmentStatusUpdate,
    seller: ActiveSellerDep,
    user: ActiveSellerUserDep,
    service: ShipmentServiceDep
):
    shipment = await service.get_shipment(shipment_id, seller.id)

    return await service.update_status(
        shipment,
        data.status,
        user.id,
        data.description,
        data.location
    )


# Customer shipment details

@router.get("/customer/{shipment_id}")
async def get_customer_shipment(
    shipment_id: int,
    customer: ActiveCustomerDep,
    service: ShipmentServiceDep
):
    return await service.get_customer_shipment(
        shipment_id,
        customer.id
    )


# Delivery partner shipment details and status

@router.get("/delivery-partner/{shipment_id}")
async def get_partner_shipment(
    shipment_id: int,
    partner: ActiveDeliveryPartnerDep,
    service: ShipmentServiceDep
):
    return await service.get_partner_shipment(
        shipment_id,
        partner.id
    )


@router.patch("/delivery-partner/{shipment_id}/status")
async def partner_update_status(
    shipment_id: int,
    data: ShipmentStatusUpdate,
    partner: ActiveDeliveryPartnerDep,
    user: ActiveDeliveryPartnerUserDep,
    service: ShipmentServiceDep
):
    shipment = await service.get_partner_shipment(
        shipment_id,
        partner.id
    )

    return await service.update_status(
        shipment,
        data.status,
        user.id,
        data.description,
        data.location
    )