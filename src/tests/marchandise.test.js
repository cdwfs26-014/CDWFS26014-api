const request = require('supertest')
const app = require('../app')
const prisma = require('../prismaClient')

let adminToken = ''
let chauffeurToken = ''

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

  // 2. Création d'un Admin et d'un Chauffeur
  await request(app).post('/api/v1/auth/register').send({ email: 'admin@test.fr', password: 'pwd', role: 'ADMIN' })
  await request(app).post('/api/v1/auth/register').send({ email: 'chauff@test.fr', password: 'pwd', role: 'CHAUFFEUR' })

  // 3. Récupération des tokens
  const resAdmin = await request(app).post('/api/v1/auth/login').send({ email: 'admin@test.fr', password: 'pwd' })
  adminToken = resAdmin.body.token

  const resChauff = await request(app).post('/api/v1/auth/login').send({ email: 'chauff@test.fr', password: 'pwd' })
  chauffeurToken = resChauff.body.token
})

afterAll(async () => {
  await prisma.$disconnect()
})

describe('Tests Fonctionnels - Marchandises', () => {

  // TEST 1 : Sécurité (Route protégée)
  it('Doit refuser l\'accès si aucun token n\'est fourni (401)', async () => {
    const res = await request(app).get('/api/v1/marchandises')
    expect(res.statusCode).toEqual(401) // Ou 403 selon comment ton middleware gère l'absence de token
  })

  // TEST 2 : Cas nominal (Admin crée une marchandise)
  it('Doit permettre à un ADMIN de créer une marchandise (201)', async () => {
    const res = await request(app)
      .post('/api/v1/marchandises')
      .set('Authorization', `Bearer ${adminToken}`) // On injecte le token !
      .send({ nom: 'Palette de ciment', poids: 500, volume: 2.5 })

    expect(res.statusCode).toEqual(201)
    expect(res.body.nom).toEqual('Palette de ciment')
  })

  // TEST 3 : Test des rôles (Chauffeur ne peut pas créer)
  it('Doit interdire à un CHAUFFEUR de créer une marchandise (403)', async () => {
    const res = await request(app)
      .post('/api/v1/marchandises')
      .set('Authorization', `Bearer ${chauffeurToken}`)
      .send({ nom: 'Colis fragile', poids: 5, volume: 0.1 })

    expect(res.statusCode).toEqual(403) // Forbidden (CheckRole a fait son job)
  })

  // TEST 4 : Lecture (Tout utilisateur connecté peut voir)
  it('Doit permettre de lister les marchandises (200)', async () => {
    const res = await request(app)
      .get('/api/v1/marchandises')
      .set('Authorization', `Bearer ${chauffeurToken}`)

    expect(res.statusCode).toEqual(200)
    expect(res.body.length).toBeGreaterThan(0)
  })
})