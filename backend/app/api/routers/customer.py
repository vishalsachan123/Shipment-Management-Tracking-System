from fastapi import APIRouter, status

from app.dependencies.auth import ActiveSellerUserDep
from app.dependencies.seller import ActiveSellerDep
from app.dependencies.customer import (
    ActiveCustomerDep,
    CustomerServiceDep
)

from app.schemas.customer import (
    CustomerCreate,
    CustomerUpdate
)


router = APIRouter(
    prefix="/customers",
    tags=["Customers"]
)


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_customer(
    data: CustomerCreate,
    seller_user: ActiveSellerUserDep,
    seller: ActiveSellerDep,
    service: CustomerServiceDep
):
    return await service.create_customer(data, seller.id)


@router.get("/")
async def get_customers(
    seller: ActiveSellerDep,
    service: CustomerServiceDep
):
    return await service.get_all_customers(seller.id)


@router.get("/{customer_id}")
async def get_customer(
    customer_id: int,
    seller: ActiveSellerDep,
    service: CustomerServiceDep
):
    return await service.get_customer(customer_id, seller.id)


@router.patch("/{customer_id}")
async def update_customer(
    customer_id: int,
    data: CustomerUpdate,
    seller: ActiveSellerDep,
    service: CustomerServiceDep
):
    return await service.update_customer(
        customer_id,
        seller.id,
        data
    )


@router.delete("/{customer_id}")
async def delete_customer(
    customer_id: int,
    seller: ActiveSellerDep,
    service: CustomerServiceDep
):
    return await service.delete_customer(
        customer_id,
        seller.id
    )


@router.get("/me/profile")
async def customer_profile(customer: ActiveCustomerDep):
    return customer