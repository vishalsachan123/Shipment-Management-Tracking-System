from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from scalar_fastapi import get_scalar_api_reference

from app.database.session import create_db_tables, engine
from app.api.master_router import master_router


@asynccontextmanager
async def lifespan(app: FastAPI):

    await create_db_tables()

    yield

    await engine.dispose()


app = FastAPI(
    title="Shipment Management API",
    lifespan=lifespan
)



app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(master_router)


@app.get("/")
async def root():
    return {"message": "Shipment API is running"}




# Scalar API Documentation
@app.get("/scalar", include_in_schema=False)
async def get_scalar_docs():
    return get_scalar_api_reference(
        openapi_url=app.openapi_url,
        title="Scalar API",
    )

