from typing import Annotated

from fastapi import Depends

from app.database.session import SessionDep

from app.repositories.shipment import ShipmentRepository
from app.repositories.customer import CustomerRepository
from app.repositories.delivery_partner import DeliveryPartnerRepository
from app.repositories.tracking import TrackingRepository

from app.services.shipment import ShipmentService
from app.services.tracking import TrackingService


def get_shipment_service(session: SessionDep):

    shipment_repository = ShipmentRepository(session)
    customer_repository = CustomerRepository(session)
    partner_repository = DeliveryPartnerRepository(session)
    tracking_repository = TrackingRepository(session)

    return ShipmentService(
        shipment_repository,
        customer_repository,
        partner_repository,
        tracking_repository
    )


ShipmentServiceDep = Annotated[
    ShipmentService,
    Depends(get_shipment_service)
]


def get_tracking_service(session: SessionDep):
    shipment_repository = ShipmentRepository(session)
    tracking_repository = TrackingRepository(session)

    return TrackingService(
        tracking_repository,
        shipment_repository
    )


TrackingServiceDep = Annotated[
    TrackingService,
    Depends(get_tracking_service)
]