# 🚀 Démarrage local NEXORA - Guide rapide

## Installation des prérequis (si nécessaire)

```bash
# Installer Python venv et pip
sudo apt update
sudo apt install -y python3-venv python3-pip

# Vérifier les versions
python3 --version
node --version
npm --version
```

## Démarrage du Backend

```bash
cd /opt/frappe_docker/nexora/backend

# Créer l'environnement virtuel
python3 -m venv venv
source venv/bin/activate

# Installer les dépendances
pip install -r requirements.txt

# Créer le fichier .env (SQLite par défaut)
cat > .env << EOF
DATABASE_URL=sqlite:///./nexora.db
PROJECT_NAME=NEXORA API
EOF

# Démarrer le serveur
python dev.py
```

Le backend sera accessible sur: **http://localhost:8006**
- API: http://localhost:8006
- Docs: http://localhost:8006/docs
- Health: http://localhost:8006/health

## Démarrage du Frontend (dans un nouveau terminal)

```bash
cd /opt/frappe_docker/nexora/frontend

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

Le frontend sera accessible sur: **http://localhost:3000**

## Alternative: Script automatique

```bash
cd /opt/frappe_docker/nexora
./start-dev.sh
```

## Vérification

1. Ouvrir http://localhost:3000 dans votre navigateur
2. Tester la navigation entre les pages
3. Tester le formulaire de contact sur http://localhost:3000/contact
4. Vérifier l'API sur http://localhost:8006/docs

## Arrêt

- Backend: `Ctrl+C` dans le terminal du backend
- Frontend: `Ctrl+C` dans le terminal du frontend
- Ou utiliser le script: `pkill -f "python dev.py"` et `pkill -f "next dev"`

## Base de données

Par défaut, SQLite est utilisé (fichier `backend/nexora.db`).

Pour utiliser MySQL/MariaDB:
1. Installer MySQL: `sudo apt install mysql-server`
2. Créer la base: `mysql -u root -p` puis:
   ```sql
   CREATE DATABASE nexora;
   CREATE USER 'nexora'@'localhost' IDENTIFIED BY 'nexorapass';
   GRANT ALL PRIVILEGES ON nexora.* TO 'nexora'@'localhost';
   FLUSH PRIVILEGES;
   ```
3. Modifier `backend/.env`:
   ```
   DATABASE_URL=mysql+pymysql://nexora:nexorapass@localhost:3306/nexora
   ```

