#!/bin/bash

# Script de démarrage pour développement local
# Usage: ./start-dev.sh

set -e

echo "🚀 Démarrage de NEXORA en mode développement local..."
echo ""

# Couleurs pour les messages
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonction pour démarrer le backend
start_backend() {
    echo -e "${BLUE}📦 Configuration du backend...${NC}"
    cd backend
    
    # Vérifier si venv existe
    if [ ! -d "venv" ]; then
        echo "Création de l'environnement virtuel Python..."
        python3 -m venv venv
    fi
    
    # Activer venv et installer dépendances
    source venv/bin/activate
    echo "Installation des dépendances Python..."
    pip install -q -r requirements.txt
    
    # Créer .env si n'existe pas
    if [ ! -f ".env" ]; then
        echo "Création du fichier .env..."
        cat > .env << EOF
DATABASE_URL=sqlite:///./nexora.db
PROJECT_NAME=NEXORA API
EOF
    fi
    
    echo -e "${GREEN}✅ Backend prêt${NC}"
    echo ""
    echo "Démarrage du backend sur http://localhost:8006"
    echo "Documentation API: http://localhost:8006/docs"
    echo ""
    
    # Démarrer le backend en arrière-plan
    python dev.py &
    BACKEND_PID=$!
    echo $BACKEND_PID > ../.backend.pid
    cd ..
}

# Fonction pour démarrer le frontend
start_frontend() {
    echo -e "${BLUE}📦 Configuration du frontend...${NC}"
    cd frontend
    
    # Installer dépendances si nécessaire
    if [ ! -d "node_modules" ]; then
        echo "Installation des dépendances npm..."
        npm install
    fi
    
    echo -e "${GREEN}✅ Frontend prêt${NC}"
    echo ""
    echo "Démarrage du frontend sur http://localhost:3000"
    echo ""
    
    # Démarrer le frontend
    npm run dev
}

# Fonction de nettoyage
cleanup() {
    echo ""
    echo "Arrêt des services..."
    if [ -f ".backend.pid" ]; then
        BACKEND_PID=$(cat .backend.pid)
        kill $BACKEND_PID 2>/dev/null || true
        rm .backend.pid
    fi
    exit 0
}

# Capturer Ctrl+C
trap cleanup INT TERM

# Démarrer les services
start_backend
sleep 3
start_frontend

