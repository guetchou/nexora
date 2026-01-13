from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.contact import ContactRequest
from app.schemas.contact import ContactRequestCreate, ContactRequestResponse

router = APIRouter(prefix="/api/v1/contact", tags=["Contact"])

@router.post("/", response_model=ContactRequestResponse, status_code=status.HTTP_201_CREATED)
def create_contact(
    contact_data: ContactRequestCreate,
    db: Session = Depends(get_db)
):
    """Créer une nouvelle demande de contact"""
    try:
        contact = ContactRequest(**contact_data.model_dump())
        db.add(contact)
        db.commit()
        db.refresh(contact)
        return contact
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Erreur lors de la création de la demande: {str(e)}"
        )

@router.get("/", response_model=list[ContactRequestResponse])
def get_contacts(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Récupérer les demandes de contact (admin uniquement en production)"""
    contacts = db.query(ContactRequest).offset(skip).limit(limit).all()
    return contacts

