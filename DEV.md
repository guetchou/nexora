# Guide de développement local NEXORA

## Prérequis

- Python 3.10+ (actuellement: 3.10.12)
- Node.js 12+ (actuellement: v12.22.9)
- npm 8+ (actuellement: 8.5.1)

## Installation

### 1. Backend (FastAPI)

```bash
cd /opt/frappe_docker/nexora/backend

# Créer un environnement virtuel
python3 -m venv venv
source venv/bin/activate  # Sur Windows: venv\Scripts\activate

# Installer les dépendances
pip install -r requirements.txt

# Créer le fichier .env
cp .env.example .env
# Éditer .env si nécessaire (par défaut SQLite)

# Démarrer le serveur de développement
python dev.py
```

Le backend sera accessible sur: http://localhost:8006
Documentation API: http://localhost:8006/docs

### 2. Frontend (Next.js)

```bash
cd /opt/frappe_docker/nexora/frontend

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

Le frontend sera accessible sur: http://localhost:3000

## Configuration

### Base de données

Par défaut, le développement utilise **SQLite** (fichier `nexora.db` dans le dossier backend).

Pour utiliser MySQL/MariaDB localement:

1. Installer MySQL ou MariaDB
2. Créer la base de données:
   ```sql
   CREATE DATABASE nexora;
   CREATE USER 'nexora'@'localhost' IDENTIFIED BY 'nexorapass';
   GRANT ALL PRIVILEGES ON nexora.* TO 'nexora'@'localhost';
   ```
3. Modifier `.env`:
   ```
   DATABASE_URL=mysql+pymysql://nexora:nexorapass@localhost:3306/nexora
   ```

### Variables d'environnement

**Backend** (`backend/.env`):
- `DATABASE_URL`: URL de connexion à la base de données
- `PROJECT_NAME`: Nom du projet

**Frontend** (`frontend/.env.local`):
- `NEXT_PUBLIC_API_URL`: URL de l'API backend (défaut: http://localhost:8006)

## Commandes utiles

### Backend

```bash
# Activer l'environnement virtuel
source venv/bin/activate

# Démarrer le serveur
python dev.py

# Vérifier la syntaxe Python
python -m py_compile app/**/*.py

# Lancer les tests (si configurés)
pytest
```

### Frontend

```bash
# Installer les dépendances
npm install

# Démarrer en mode développement
npm run dev

# Build pour production
npm run build

# Démarrer en mode production
npm run start

# Linter
npm run lint
```

## Structure des fichiers

```
nexora/
├── backend/
│   ├── venv/              # Environnement virtuel Python (gitignored)
│   ├── app/               # Code source
│   ├── nexora.db          # Base SQLite (gitignored)
│   ├── .env               # Variables d'environnement (gitignored)
│   ├── dev.py             # Script de démarrage dev
│   └── requirements.txt
└── frontend/
    ├── node_modules/      # Dépendances npm (gitignored)
    ├── .next/             # Build Next.js (gitignored)
    ├── .env.local         # Variables d'environnement (gitignored)
    └── pages/             # Pages Next.js
```

## Dépannage

### Le backend ne démarre pas

- Vérifier que l'environnement virtuel est activé
- Vérifier que toutes les dépendances sont installées: `pip install -r requirements.txt`
- Vérifier le fichier `.env` existe et est correct

### Le frontend ne démarre pas

- Vérifier que `node_modules` est installé: `npm install`
- Vérifier les erreurs dans la console
- Nettoyer et réinstaller: `rm -rf node_modules .next && npm install`

### Erreurs de connexion à la base de données

- Pour SQLite: vérifier les permissions d'écriture dans le dossier backend
- Pour MySQL: vérifier que le service est démarré et les credentials sont corrects

## Workflow recommandé

1. Démarrer le backend: `cd backend && python dev.py`
2. Dans un autre terminal, démarrer le frontend: `cd frontend && npm run dev`
3. Ouvrir http://localhost:3000 dans le navigateur
4. Les modifications sont rechargées automatiquement (hot reload)

