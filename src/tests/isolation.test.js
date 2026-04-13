const request = require('supertest')
const app = require('../app')
const prisma = require('../prismaClient')

describe('Tests de Sécurité - Cloisonnement (IDOR)', () => {
  let tokenChauffeurA, tokenChauffeurB
  let tourneeB_Id, livraisonChauffeurB_Id

  beforeAll(async () => {
    // 1. Nettoyage ordonné (Enfants -> Parents)
    await prisma.livraison_Marchandise.deleteMany()
    await prisma.livraison.deleteMany()
    await prisma.tournee.deleteMany()
    await prisma.adresse.deleteMany()
    await prisma.marchandise.deleteMany()
    await prisma.chauffeur.deleteMany()
    await prisma.client.deleteMany()
    await prisma.user.deleteMany()

    // 2. Création de deux chauffeurs (User + Profil)
    // Chauffeur A
    await request(app).post('/api/v1/auth/register').send({ email: 'chauffA@test.fr', password: 'pwd', role: 'CHAUFFEUR' })
    const userA = await prisma.user.findUnique({ where: { email: 'chauffA@test.fr' } })
    await prisma.chauffeur.create({ data: { nom: 'A', prenom: 'A', userId: userA.id } })
    const resA = await request(app).post('/api/v1/auth/login').send({ email: 'chauffA@test.fr', password: 'pwd' })
    tokenChauffeurA = resA.body.token

    // Chauffeur B
    await request(app).post('/api/v1/auth/register').send({ email: 'chauffB@test.fr', password: 'pwd', role: 'CHAUFFEUR' })
    const userB = await prisma.user.findUnique({ where: { email: 'chauffB@test.fr' } })
    const profB = await prisma.chauffeur.create({ data: { nom: 'B', prenom: 'B', userId: userB.id } })
    const resB = await request(app).post('/api/v1/auth/login').send({ email: 'chauffB@test.fr', password: 'pwd' })
    tokenChauffeurB = resB.body.token

    // 3. Création des données pour le Chauffeur B
    const userClient = await prisma.user.create({ data: { email: 'client@test.fr', password: 'pwd', role: 'CLIENT' } })
    const profClient = await prisma.client.create({ data: { nom: 'Client', userId: userClient.id } })
    const adresse = await prisma.adresse.create({ data: { rue: 'Test', ville: 'Test', code_postal: '000', pays: 'FR' } })

    const tourneeB = await prisma.tournee.create({ data: { date: new Date(), chauffeurId: profB.id } })
    tourneeB_Id = tourneeB.id

    const livraisonB = await prisma.livraison.create({
      data: { tourneeId: tourneeB.id, clientId: profClient.id, adresseId: adresse.id }
    })
    livraisonChauffeurB_Id = livraisonB.id
  })

  afterAll(async () => {
    await prisma.$disconnect()
  })

  // TEST 1 : Modification interdite (Critère Cr15.1)
  it('Doit interdire au Chauffeur A de modifier une livraison du Chauffeur B (403)', async () => {
    const res = await request(app)
      .patch(`/api/v1/livraisons/${livraisonChauffeurB_Id}/statut`)
      .set('Authorization', `Bearer ${tokenChauffeurA}`)
      .send({ statut: 'LIVREE' })

    expect(res.statusCode).toEqual(403)
  })

  // TEST 2 : Consultation interdite (Critère Cr15.1)
  it('Doit interdire au Chauffeur A de voir le détail de la tournée du Chauffeur B (403)', async () => {
    const res = await request(app)
      .get(`/api/v1/tournees/${tourneeB_Id}`)
      .set('Authorization', `Bearer ${tokenChauffeurA}`)

    expect(res.statusCode).toEqual(403)
  })
})