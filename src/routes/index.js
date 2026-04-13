const express = require('express')

// Controllers
const AuthController = require('../controllers/authController')
const UserController = require('../controllers/userController')
const TourneeController = require('../controllers/tourneeController')
const LivraisonController = require('../controllers/livraisonController')
const ClientController = require('../controllers/clientController')
const MarchandiseController = require('../controllers/marchandiseController')
const AdresseController = require('../controllers/adresseController')
// J'ajoute le ChauffeurController si tu as une route pour
const ChauffeurController = require('../controllers/chauffeurController') 

// Middlewares
const authMiddleware = require('../middlewares/auth')
const checkRole = require('../middlewares/role')
const { authLimiter, authUserLimiter } = require('../middlewares/rateLimiter')

const router = express.Router()

// ======================
// AUTH
// ======================
router.post('/auth/register', authLimiter, AuthController.register)
router.post('/auth/login', authLimiter, AuthController.login)

// ======================
// USER / PROFILE
// ======================
router.get('/profile', authMiddleware, UserController.profile)
router.get('/users', authMiddleware, checkRole('admin'), UserController.getAllUsers)
router.get('/users/:id', authMiddleware, checkRole('admin'), UserController.getUserById)

// ======================
// CHAUFFEURS
// ======================
router.get('/chauffeurs', authMiddleware, checkRole('admin'), ChauffeurController.getAll)
router.get('/chauffeurs/:id', authMiddleware, ChauffeurController.getById)

// ======================
// TOURNEES
// ======================
// chauffeur → ses tournées
router.get(
  '/tournees/me',
  authMiddleware,
  checkRole('chauffeur'),
  TourneeController.getMyTournees
)

// admin → création tournée
router.post(
  '/tournees',
  authMiddleware,
  checkRole('admin'),
  TourneeController.create
)

// consultation tournée
router.get(
  '/tournees/:id',
  authMiddleware,
  TourneeController.getById
)

// ======================
// LIVRAISONS
// ======================
// Récupérer les livraisons d'une tournée (Route imbriquée RESTful)
router.get(
  '/tournees/:id/livraisons',
  authMiddleware,
  LivraisonController.getByTournee
)

// Modifier le statut (PATCH est meilleur que PUT ici)
router.patch(
  '/livraisons/:id/statut',
  authMiddleware,
  checkRole('chauffeur'),
  LivraisonController.updateStatut
)

// Admin crée une livraison
router.post(
  '/livraisons',
  authMiddleware,
  checkRole('admin'),
  LivraisonController.create
)

// Client voit ses livraisons
router.get(
  '/livraisons/me',
  authMiddleware,
  checkRole('client'),
  LivraisonController.getMyLivraisons
)

// ======================
// CLIENTS
// ======================

router.get(
  '/clients',
  authMiddleware,
  checkRole('admin'), // 🔒 Seul l'admin peut lister tous les clients
  ClientController.getAll
)

router.get(
  '/clients/:id',
  authMiddleware,
  ClientController.getById
)

// ======================
// MARCHANDISES
// ======================
router.get(
  '/marchandises',
  authMiddleware,
  MarchandiseController.getAll
)

router.post(
  '/marchandises',
  authMiddleware,
  checkRole('admin'),
  MarchandiseController.create
)

// ======================
// ADRESSES
// ======================
router.get(
  '/adresses',
  authMiddleware,
  checkRole('admin'),
  AdresseController.getAll
)

router.post(
  '/adresses',
  authMiddleware,
  checkRole('admin'),
  AdresseController.create
)

router.get(
  '/adresses/:id',
  authMiddleware,
  AdresseController.getById
)

module.exports = router