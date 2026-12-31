from typing import Annotated

from fastapi import Depends, HTTPException

from app.database.session import SessionDep
from app.dependencies.auth import ActiveDeliveryPartnerUserDep

from app.repositories.delivery_partner import DeliveryPartnerRepository
from app.repositories.auth import AuthRepository

from app.services.delivery_partner import DeliveryPartnerService
from app.models.delivery_partner import DeliveryPartner


def get_delivery_partner_service(session: SessionDep):
    repository = DeliveryPartnerRepository(session)
    auth_repository = AuthRepository(session)

    return DeliveryPartnerService(repository, auth_repository)


DeliveryPartnerServiceDep = Annotated[
    DeliveryPartnerService,
    Depends(get_delivery_partner_service)
]


async def get_active_delivery_partner(
    user: ActiveDeliveryPartnerUserDep,
    service: DeliveryPartnerServiceDep
):
    partner = await service.repository.get_by_user_id(user.id)

    if not partner:
        raise HTTPException(404, "Delivery partner profile not found")

    return partner


ActiveDeliveryPartnerDep = Annotated[
    DeliveryPartner,
    Depends(get_active_delivery_partner)
]