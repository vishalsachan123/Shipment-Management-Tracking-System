from fastapi import APIRouter
from .routers import  seller, auth

master_router = APIRouter()
master_router.include_router(auth.router)