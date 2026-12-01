
# ElectroShop – Mini Projet DevOps

## Présentation
ElectroShop est une application web CRUD permettant de gérer des produits.

## Technologies utilisées
- Frontend : React.js, Vite, Axios
- Backend : Node.js, Express.js
- Base de données : PostgreSQL
- Conteneurisation : Docker, Docker Compose
- CI/CD : Jenkins
- Versionnement : Git et GitHub

## Fonctionnalités
- Ajouter un produit
- Afficher les produits
- Modifier un produit
- Supprimer un produit

## Architecture
- frontend/
- backend/
- Jenkinsfile
- compose.yaml
- README.md

## Installation

```bash
git clone https://github.com/khawlakadri111/tp1-crud.git
cd tp1-crud
docker compose up -d --build
```


## 🚀 Accès aux services

- Frontend : http://localhost:5173
- Backend API : http://localhost:3000
- API Products : http://localhost:3000/api/products
- Jenkins Dashboard : http://localhost:8081

## 🐳 Docker

Docker est utilisé pour conteneuriser et exécuter les services du projet avec Docker Compose.

Commandes utilisées :

```bash
docker compose up -d --build
docker compose ps
docker compose logs
docker compose down
```

## ⚙️ Jenkins

Jenkins est utilisé pour automatiser le pipeline CI/CD du projet.

- Dashboard : http://localhost:8081
- Pipeline : tp1-crud-pipeline
- Fichier de configuration : Jenkinsfile

Jenkins permet d'exécuter et de suivre les étapes du pipeline.

