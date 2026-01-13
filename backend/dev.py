#!/usr/bin/env python3
"""
Script de démarrage pour le développement local
Usage: python dev.py
"""

import uvicorn
import os
from pathlib import Path

if __name__ == "__main__":
    # S'assurer qu'on est dans le bon répertoire
    os.chdir(Path(__file__).parent)
    
    # Démarrer le serveur avec rechargement automatique
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8006,
        reload=True,
        reload_dirs=["app"],
        log_level="info"
    )

