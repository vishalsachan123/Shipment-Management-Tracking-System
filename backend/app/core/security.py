from datetime import datetime, timedelta, timezone

from passlib.context import CryptContext
from jose import jwt, JWTError

from app.core.config import security_settings


pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(
    plain_password: str,
    hashed_password: str
) -> bool:
    return pwd_context.verify(
        plain_password,
        hashed_password
    )


def create_access_token(seller_id: int) -> str:

    expire = datetime.now(timezone.utc) + timedelta(
        minutes=security_settings.ACCESS_TOKEN_EXPIRE_MINUTES
        
    )

    payload = {
        "sub": str(seller_id),
        "exp": expire
    }

    return jwt.encode(
        payload,
        security_settings.JWT_SECRET,
        algorithm=security_settings.JWT_ALGORITHM
    )


def decode_access_token(token: str):

    try:
        payload = jwt.decode(
            token,
            security_settings.JWT_SECRET,
            algorithms=[security_settings.JWT_ALGORITHM]
        )

        seller_id = payload.get("sub")

        if seller_id is None:
            return None

        return int(seller_id)

    except (JWTError, ValueError, TypeError):
        return None