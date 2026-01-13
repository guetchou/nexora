from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import Base, engine
from app.routers import contact
from app.core.config import settings
from app.utils.logger import logger

# Créer les tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="API NEXORA - Opérateur d'exécution pour systèmes fiables et durables",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://frontend:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(contact.router)

@app.get("/")
def root():
    return {
        "message": "API NEXORA",
        "version": "1.0.0",
        "status": "operational"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.on_event("startup")
async def startup_event():
    logger.info("NEXORA API démarrée")
    logger.info(f"Base de données: {settings.DATABASE_URL.split('@')[1] if '@' in settings.DATABASE_URL else 'configurée'}")

@app.on_event("shutdown")
async def shutdown_event():
    logger.info("NEXORA API arrêtée")

