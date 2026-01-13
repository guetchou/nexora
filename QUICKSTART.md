# 🚀 Guide de démarrage rapide NEXORA

## Installation en 3 étapes

### 1. Aller dans le dossier

```bash
cd /opt/frappe_docker/nexora
```

### 2. Démarrer avec Docker Compose

```bash
docker compose up -d
```

Ou utiliser le script :

```bash
./start.sh
```

### 3. Accéder aux services

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:8006
- **Documentation API** : http://localhost:8006/docs

## Vérification rapide

```bash
# Vérifier que tous les services sont démarrés
docker compose ps

# Vérifier les logs
docker compose logs -f

# Tester le backend
curl http://localhost:8006/health
```

## Structure des pages

1. **/** - Accueil avec proposition de valeur
2. **/a-propos** - Vision, mission, positionnement
3. **/ce-que-nous-faisons** - 3 axes d'intervention
4. **/solutions** - Solutions par type d'organisation
5. **/methodologie** - Processus en 5 étapes
6. **/secteurs** - Secteurs d'activité
7. **/technologies** - Stack technique
8. **/contact** - Formulaire de contact

## Commandes utiles

```bash
# Arrêter les services
docker compose down

# Redémarrer les services
docker compose restart

# Reconstruire les images
docker compose build --no-cache

# Voir les logs d'un service spécifique
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f mysql

# Accéder à la base de données
docker compose exec mysql mysql -u nexora -pnexorapass nexora
```

## Ports utilisés

- **3000** : Frontend Next.js
- **8006** : Backend FastAPI
- **3307** : MySQL (exposé sur l'hôte)

Ces ports sont choisis pour éviter les conflits avec l'environnement Frappe existant.

## Dépannage

Si un service ne démarre pas :

1. Vérifier les logs : `docker compose logs [service]`
2. Vérifier que les ports ne sont pas déjà utilisés
3. Vérifier l'espace disque disponible
4. Reconstruire les images : `docker compose build --no-cache`

Pour plus de détails, voir [TEST.md](TEST.md)

