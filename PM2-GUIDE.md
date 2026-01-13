# PM2 Configuration pour NEXORA

## Installation

```bash
cd /opt/frappe_docker/nexora
npm install pm2 --save-dev
```

## Commandes PM2

### Démarrer les services
```bash
npm start
# ou
pm2 start ecosystem.config.js
```

### Voir les logs en temps réel
```bash
npm run logs
# ou
pm2 logs
# Logs spécifiques
pm2 logs nexora-backend
pm2 logs nexora-frontend
```

### Monitoring en temps réel
```bash
npm run monit
# ou
pm2 monit
```

### Voir le statut
```bash
npm run status
# ou
pm2 status
```

### Redémarrer
```bash
npm run restart
# ou
pm2 restart all
pm2 restart nexora-backend
pm2 restart nexora-frontend
```

### Arrêter
```bash
npm stop
# ou
pm2 stop all
```

### Supprimer de PM2
```bash
npm run delete
# ou
pm2 delete all
```

## Interface Web PM2 (optionnel)

```bash
pm2 web
# Accès sur http://localhost:9615
```

## Sauvegarder la configuration

```bash
pm2 save
pm2 startup
```

## Logs

Les logs sont sauvegardés dans `./logs/` :
- `backend-error.log` - Erreurs backend
- `backend-out.log` - Sortie backend
- `frontend-error.log` - Erreurs frontend
- `frontend-out.log` - Sortie frontend

## Monitoring

PM2 permet de voir en temps réel :
- CPU usage
- Memory usage
- Restart count
- Uptime
- Logs en streaming

