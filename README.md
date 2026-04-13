# 🚛 API Logistique - Gestion de Tournées (LEGENDRE)

## 📝 Présentation du projet
Ce projet consiste en le développement d'une **API REST sécurisée** pour l'entreprise de transport locale **LEGENDRE**. L'objectif est de digitaliser l'organisation quotidienne des tournées de livraison.

L'API permet :
* **Aux administrateurs** : de gérer les chauffeurs, les marchandises, les adresses, les clients et de planifier les tournées.
* **Aux chauffeurs** : de consulter leurs tournées journalières et de mettre à jour le statut des livraisons.
* **Aux clients** : de suivre leurs livraisons en temps réel.

## 🛠️ Stack Technique
* **Runtime** : Node.js **v24.11.1** (npm **v11.6.2**)
* **Base de données** : SQLite (via `better-sqlite3`)
* **ORM** : Prisma 7 (avec adaptateur spécifique)
* **Sécurité** : JWT (JSON Web Token), bcryptjs & Helmet (headers sécurisés)
* **Tests** : Jest & Supertest
* **Documentation** : Swagger UI (OpenAPI 3.0)

## 🚀 Installation et Configuration

### 1. Prérequis
* Node.js (**v24.11.1**)
* npm (**v11.6.2**)

### 2. Clonage et dépendances
```bash
git clone <votre-repo-url>
cd api-logistique-legendre
npm install
```

### 3. Variables d'environnement
Créez un fichier `.env` à la racine :
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="votre_secret_ultra_securise"
PORT=3000
```

### 4. Initialisation (Prisma 7)
```bash
npx prisma generate
npx prisma migrate dev --name init
```

## 🚥 Utilisation et Données de test

### Peupler la base de données
Pour tester l'API immédiatement avec des profils pré-configurés (Admin, Chauffeur, Client) :
```bash
node prisma/seed.js
```
*Note : Les mots de passe par défaut sont tous `password123`.*

### Démarrage
* **Développement** : `npm run dev` (rechargement automatique via nodemon)
* **Production** : `npm start`

L'API est accessible sur `http://localhost:3000/api/v1`.
👉 **Documentation Swagger** : `http://localhost:3000/api-docs`

## 🧪 Tests et Robustesse
Le projet inclut des tests automatisés validant la sécurité et l'isolation des données (IDOR).
```bash
npm run test
```
⚠️ **Important :** L'exécution des tests nettoie intégralement la base de données pour garantir l'isolation des tests. **Relancez le script de seed** (`node prisma/seed.js`) après les tests si vous souhaitez réutiliser Swagger.

## 🔒 Sécurité et Rôles
L'accès est protégé par une vérification stricte des rôles (Case-Insensitive) et du cloisonnement horizontal :
* **ADMIN** : Accès total au CRUD et gestion globale.
* **CHAUFFEUR** : Ne voit que **ses** tournées et ne peut modifier que le statut de **ses** livraisons.
* **CLIENT** : Ne voit que **ses** livraisons rattachées.

## 📁 Structure du projet
```text
src/
├── controllers/    # Logique métier (Vérifications d'accès incluses)
├── middlewares/    # Authentification JWT, Rôles, RateLimiter
├── routes/         # Endpoints RESTful
├── tests/          # Tests fonctionnels et tests d'isolation (IDOR)
├── app.js          # Config Express et Middlewares de sécurité (Helmet)
├── prismaClient.js # Instance Prisma avec adaptateur SQLite
└── swagger.js      # Configuration de la documentation
prisma/             # Schéma de base de données et Script de Seed
dump.sql            # Export SQL de la structure de la base
collection_postman.json # Collection pour import rapide
```


