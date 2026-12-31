from fastapi import HTTPException

from app.models.user import User, UserRole
from app.models.customer import Customer
from app.core.security import hash_password


class CustomerService:

    def __init__(self, repository, auth_repository):
        self.repository = repository
        self.auth_repository = auth_repository

    async def create_customer(self, data, seller_id: int):

        existing_user = await self.auth_repository.get_by_email(
            data.email
        )

        if existing_user:
            raise HTTPException(409, "Email already registered")

        session = self.auth_repository.session

        try:
            user = User(
                name=data.name,
                email=data.email,
                password_hash=hash_password(data.password),
                role=UserRole.CUSTOMER,
                is_active=True
            )

            session.add(user)
            await session.flush()

            customer = Customer(
                user_id=user.id,
                seller_id=seller_id,
                phone=data.phone,
                address=data.address,
                city=data.city,
                state=data.state,
                postal_code=data.postal_code,
                country=data.country
            )

            session.add(customer)
            await session.commit()
            await session.refresh(customer)

            return customer

        except Exception:
            await session.rollback()
            raise

    async def get_all_customers(self, seller_id: int):
        return await self.repository.get_all(seller_id)

    async def get_customer(self, customer_id: int, seller_id: int):
        customer = await self.repository.get_by_id(
            customer_id,
            seller_id
        )

        if not customer:
            raise HTTPException(404, "Customer not found")

        return customer

    async def update_customer(self, customer_id, seller_id, data):
        customer = await self.get_customer(customer_id, seller_id)

        updates = data.model_dump(
            exclude_unset=True,
            exclude_none=True
        )

        for key, value in updates.items():
            setattr(customer, key, value)

        return await self.repository.update(customer)

    async def delete_customer(self, customer_id, seller_id):
        customer = await self.get_customer(customer_id, seller_id)

        has_shipments = await self.repository.has_shipments(
            customer_id,
            seller_id
        )

        if has_shipments:
            raise HTTPException(
                409,
                "Customer has shipments and cannot be deleted"
            )

        await self.repository.delete(customer)
        return {"message": "Customer deleted successfully"}