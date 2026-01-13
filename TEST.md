# Guide de test NEXORA

## Prérequis

- Docker et Docker Compose installés
- Ports 3000, 8006, 3307 disponibles

## Démarrage

```bash
cd /opt/frappe_docker/nexora
docker compose up -d
```

Attendre 1-2 minutes pour que tous les services démarrent.

## Tests à effectuer

### 1. Vérification des services

```bash
docker compose ps
```

Tous les services doivent être "Up" et "healthy".

### 2. Test du backend

```bash
# Test de santé
curl http://localhost:8006/health

# Test de la racine
curl http://localhost:8006/

# Documentation API
# Ouvrir dans le navigateur: http://localhost:8006/docs
```

### 3. Test du frontend

Ouvrir dans le navigateur: http://localhost:3000

Vérifier :
- ✅ Page d'accueil s'affiche
- ✅ Navigation fonctionne
- ✅ Toutes les pages sont accessibles
- ✅ Formulaire de contact fonctionne

### 4. Test du formulaire de contact

1. Aller sur http://localhost:3000/contact
2. Remplir le formulaire
3. Envoyer
4. Vérifier dans la base de données :

```bash
docker compose exec mysql mysql -u nexora -pnexorapass nexora -e "SELECT * FROM contact_requests;"
```

### 5. Test de la base de données

```bash
# Se connecter à MySQL
docker compose exec mysql mysql -u nexora -pnexorapass nexora

# Vérifier les tables
SHOW TABLES;

# Vérifier la structure de contact_requests
DESCRIBE contact_requests;
```

## Logs

```bash
# Tous les services
docker compose logs -f

# Backend uniquement
docker compose logs -f backend

# Frontend uniquement
docker compose logs -f frontend

# MySQL uniquement
docker compose logs -f mysql
```

## Arrêt

```bash
docker compose down
```

Pour supprimer aussi les volumes (données) :

```bash
docker compose down -v
```

## Dépannage

### Le backend ne démarre pas

```bash
docker compose logs backend
```

Vérifier :
- La connexion à MySQL
- Les variables d'environnement
- Les imports Python

### Le frontend ne démarre pas

```bash
docker compose logs frontend
```

Vérifier :
- Les dépendances npm installées
- Les erreurs TypeScript
- La connexion au backend

### MySQL ne démarre pas

```bash
docker compose logs mysql
```

Vérifier :
- Le port 3307 n'est pas déjà utilisé
- Les permissions du volume

