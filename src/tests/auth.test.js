const request = require('supertest')
const app = require('../app')
const prisma = require('../prismaClient')

// Avant tous les tests, on nettoie la table User pour avoir une base saine
beforeAll(async () => {
  // Nettoyage dans l'ordre strict des dépendances (enfants -> parents)
  await prisma.livraison_Marchandise.deleteMany()
  await prisma.livraison.deleteMany()
  await prisma.tournee.deleteMany()
  await prisma.adresse.deleteMany()
  await prisma.marchandise.deleteMany()
  await prisma.chauffeur.deleteMany()
  await prisma.client.deleteMany()
  await prisma.user.deleteMany()
})

// Après tous les tests, on ferme la connexion à la BDD
afterAll(async () => {
  await prisma.$disconnect()
})

describe('Tests Fonctionnels - Authentification (/auth)', () => {

  const testUser = {
    email: 'testchauffeur@legendre.fr',
    password: 'password123',
    role: 'CHAUFFEUR'
  }

  // TEST 1 : Cas nominal (Succès)
  it('Doit inscrire un nouvel utilisateur (201)', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send(testUser)

    expect(res.statusCode).toEqual(201)
    expect(res.body).toHaveProperty('id')
    expect(res.body.email).toEqual(testUser.email)
    expect(res.body).not.toHaveProperty('password') // Vérifie qu'on ne renvoie pas le mot de passe !
  })

  // TEST 2 : Gestion d'erreur (Doublon)
  it('Doit refuser une inscription avec un email déjà existant (409)', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send(testUser)

    expect(res.statusCode).toEqual(409)
    expect(res.body.error).toBe('Email already exists')
  })

  // TEST 3 : Login (Succès et récupération du JWT)
  it('Doit connecter l\'utilisateur et retourner un JWT (200)', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: testUser.email, password: testUser.password })

    expect(res.statusCode).toEqual(200)
    expect(res.body).toHaveProperty('token')
  })

  // TEST 4 : Erreur d'authentification (Mauvais mot de passe)
  it('Doit refuser la connexion avec un mauvais mot de passe (401)', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: testUser.email, password: 'wrongpassword' })

    expect(res.statusCode).toEqual(401)
    expect(res.body.error).toBe('Invalid credentials')
  })
})