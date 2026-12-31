from sqlmodel import SQLModel#, Session
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from app.core.config import db_settings
from sqlalchemy.orm import sessionmaker
from typing import Annotated
from fastapi import Depends




engine = create_async_engine(
    url = db_settings.POSTGRES_URL,
    echo = True

)

async_session = sessionmaker(
        bind=engine,
        class_= AsyncSession,
        expire_on_commit= False
    )


async def create_db_tables():
    async with engine.begin() as connection:
        from app.models.seller import Seller
        from app.models.customer import Customer
        from app.models.shipment import Shipment
        await connection.run_sync(SQLModel.metadata.create_all)


async def get_session():
    async with async_session() as session:
        yield session

SessionDep = Annotated[
    AsyncSession,
    Depends(get_session)
]

"""
# from  sqlalchemy import create_engine
# from typing import Annotated
# from fastapi import Depends
# pip install "psycopg[binary]" Synchronous Setup (Standard)
# pip install asyncpg  Asynchronous Setup (Recommended for FastAPI)
# pip install sqlalchemy[asyncio]

def get_session():
    with Session(bind=engine) as session:
        yield session
    # 1. create_engine() creates the database engine.
    # 2. Session(bind=engine) creates a new session connected to that engine.
    # 3. yield session provides that session to your FastAPI endpoint.
    # 4. When the request finishes, the with block closes the session.

SessionDep = Annotated[Session, Depends(get_session)]

# if you dont want to write Depends(get_session) every time in endpoints then we can use Annotated Type

# from sqlalchemy import create_engine
# from sqlmodel import SQLModel

# engine = create_engine(
#     url="sqlite:///sqlite.db",
#     echo=True,
#     connect_args={
#         "check_same_thread" : False
#     }
# )

# from .models import Shipment
# SQLModel.metadata.create_all(bind = engine)
# session = Session(bind = engine)
# note here that Session is context manged """
