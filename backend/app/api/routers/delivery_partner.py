from fastapi import APIRouter, status

from app.dependencies.seller import ActiveSellerDep
from app.dependencies.delivery_partner import (
    ActiveDeliveryPartnerDep,
    DeliveryPartnerServiceDep
)

from app.schemas.delivery_partner import (
    DeliveryPartnerCreate,
    DeliveryPartnerUpdate
)


router = APIRouter(
    prefix="/delivery-partners",
    tags=["Delivery Partners"]
)


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_partner(
    data: DeliveryPartnerCreate,
    seller: ActiveSellerDep,
    service: DeliveryPartnerServiceDep
):
    return await service.create_partner(data, seller.id)


@router.get("/")
async def get_partners(
    seller: ActiveSellerDep,
    service: DeliveryPartnerServiceDep
):
    return await service.get_all(seller.id)


@router.get("/me/profile")
async def get_partner_profile(
    partner: ActiveDeliveryPartnerDep
):
    return partner


@router.get("/{partner_id}")
async def get_partner(
    partner_id: int,
    seller: ActiveSellerDep,
    service: DeliveryPartnerServiceDep
):
    return await service.get_partner(partner_id, seller.id)


@router.patch("/{partner_id}")
async def update_partner(
    partner_id: int,
    data: DeliveryPartnerUpdate,
    seller: ActiveSellerDep,
    service: DeliveryPartnerServiceDep
):
    return await service.update_partner(
        partner_id,
        seller.id,
        data
    )


@router.delete("/{partner_id}")
async def deactivate_partner(
    partner_id: int,
    seller: ActiveSellerDep,
    service: DeliveryPartnerServiceDep
):
    return await service.deactivate_partner(
        partner_id,
        seller.id
    )