from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
from app.core.database import Base

class ContactRequest(Base):
    __tablename__ = "contact_requests"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    organization = Column(String(255), nullable=True)
    message = Column(Text, nullable=False)
    request_type = Column(String(50), nullable=True)  # entreprise, institution, partenariat
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

