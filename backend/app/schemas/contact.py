from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class ContactRequestBase(BaseModel):
    name: str
    email: EmailStr
    organization: Optional[str] = None
    message: str
    request_type: Optional[str] = None

class ContactRequestCreate(ContactRequestBase):
    pass

class ContactRequestResponse(ContactRequestBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

