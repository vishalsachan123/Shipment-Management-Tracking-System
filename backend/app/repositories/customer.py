from sqlmodel import select

from app.models.customer import Customer
from app.models.shipment import Shipment


class CustomerRepository:

    def __init__(self, session):
        self.session = session

    async def create(self, customer: Customer):
        self.session.add(customer)
        await self.session.flush()
        return customer

    async def get_all(self, seller_id: int):
        statement = select(Customer).where(
            Customer.seller_id == seller_id
        )

        result = await self.session.execute(statement)
        return result.scalars().all()

    async def get_by_id(
        self,
        customer_id: int,
        seller_id: int
    ):
        statement = select(Customer).where(
            Customer.id == customer_id,
            Customer.seller_id == seller_id
        )

        result = await self.session.execute(statement)
        return result.scalar_one_or_none()

    async def get_by_user_id(self, user_id: int):
        statement = select(Customer).where(
            Customer.user_id == user_id
        )

        result = await self.session.execute(statement)
        return result.scalar_one_or_none()

    async def update(self, customer: Customer):
        await self.session.commit()
        await self.session.refresh(customer)
        return customer

    async def delete(self, customer: Customer):
        await self.session.delete(customer)
        await self.session.commit()

    async def has_shipments(self, customer_id: int, seller_id: int):
        statement = select(Shipment.id).where(
            Shipment.customer_id == customer_id,
            Shipment.seller_id == seller_id
        ).limit(1)

        result = await self.session.execute(statement)
        return result.scalar_one_or_none() is not None