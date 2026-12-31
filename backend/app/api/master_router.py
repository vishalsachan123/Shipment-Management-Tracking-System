from fastapi import APIRouter

from app.api.routers import (
    auth,
    seller,
    customer,
    delivery_partner,
    shipment,
    tracking
)


master_router = APIRouter()

master_router.include_router(auth.router)
master_router.include_router(seller.router)
master_router.include_router(customer.router)
master_router.include_router(delivery_partner.router)
master_router.include_router(shipment.router)
master_router.include_router(tracking.router)