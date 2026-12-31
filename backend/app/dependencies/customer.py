from typing import Annotated

from fastapi import Depends, HTTPException

from app.database.session import SessionDep
from app.dependencies.auth import ActiveCustomerUserDep

from app.repositories.customer import CustomerRepository
from app.repositories.auth import AuthRepository

from app.services.customer import CustomerService
from app.models.customer import Customer


def get_customer_service(session: SessionDep):
    repository = CustomerRepository(session)
    auth_repository = AuthRepository(session)

    return CustomerService(repository, auth_repository)


CustomerServiceDep = Annotated[
    CustomerService,
    Depends(get_customer_service)
]


async def get_active_customer(
    user: ActiveCustomerUserDep,
    service: CustomerServiceDep
):
    customer = await service.repository.get_by_user_id(user.id)

    if not customer:
        raise HTTPException(404, "Customer profile not found")

    return customer


ActiveCustomerDep = Annotated[
    Customer,
    Depends(get_active_customer)
]