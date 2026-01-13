#!/bin/bash

# Script de démarrage pour NEXORA
# Usage: ./start.sh

set -e

echo "🚀 Démarrage de NEXORA..."
echo ""

# Vérifier que Docker est installé
if ! command -v docker &> /dev/null; then
    echo "❌ Docker n'est pas installé. Veuillez installer Docker d'abord."
    exit 1
fi

# Vérifier que Docker Compose est installé
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose n'est pas installé. Veuillez installer Docker Compose d'abord."
    exit 1
fi

# Construire et démarrer les services
echo "📦 Construction des images Docker..."
docker compose build

echo ""
echo "🚀 Démarrage des services..."
docker compose up -d

echo ""
echo "⏳ Attente du démarrage des services..."
sleep 10

echo ""
echo "✅ NEXORA est démarré !"
echo ""
echo "📍 URLs disponibles :"
echo "   - Frontend:  http://localhost:3000"
echo "   - Backend:   http://localhost:8006"
echo "   - API Docs:  http://localhost:8006/docs"
echo ""
echo "📊 Vérification de l'état des services..."
docker compose ps

echo ""
echo "📝 Pour voir les logs :"
echo "   docker compose logs -f"
echo ""
echo "🛑 Pour arrêter les services :"
echo "   docker compose down"

