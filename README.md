# NEXORA - Site Web Corporate

Site web corporate pour NEXORA, opérateur d'exécution pour systèmes fiables, mesurables et durables.

## Architecture

- **Frontend**: Next.js 14 avec TypeScript
- **Backend**: FastAPI (Python 3.11)
- **Base de données**: MySQL 8
- **Orchestration**: Docker Compose

## Structure du projet

```
nexora/
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app/
│       ├── main.py
│       ├── core/
│       ├── models/
│       ├── schemas/
│       ├── routers/
│       └── utils/
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── pages/
    ├── components/
    ├── services/
    └── styles/
```

## Ports utilisés

- **Frontend**: 3000
- **Backend API**: 8006
- **MySQL**: 3307

## Démarrage rapide

```bash
cd nexora
docker compose up -d
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8006
- API Docs: http://localhost:8006/docs

## Pages disponibles

1. **Accueil** (`/`) - Proposition de valeur, ce que fait NEXORA, pour qui, pourquoi
2. **À propos** (`/a-propos`) - Vision, mission, positionnement
3. **Ce que nous faisons** (`/ce-que-nous-faisons`) - 3 axes: Structuration, Systèmes, Exploitation
4. **Solutions** (`/solutions`) - Solutions par type d'organisation
5. **Méthodologie** (`/methodologie`) - Processus en 5 étapes
6. **Secteurs** (`/secteurs`) - Secteurs d'activité
7. **Technologies** (`/technologies`) - Stack technique
8. **Contact** (`/contact`) - Formulaire de contact

## Développement

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Notes

- Les ports sont choisis pour éviter les conflits avec l'environnement Frappe existant
- La base de données MySQL est isolée dans son propre volume Docker
- CORS est configuré pour permettre les requêtes depuis le frontend

