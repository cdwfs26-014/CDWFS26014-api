// prisma/seed.js
const prisma = require('../src/prismaClient') // Assure-toi que le chemin est bon
const bcrypt = require('bcryptjs')

async function main() {
  console.log('🌱 Démarrage du seeding...')

  // 1. Nettoyage de la base (pour pouvoir relancer le script à l'infini sans erreur)
  await prisma.livraison_Marchandise.deleteMany()
  await prisma.livraison.deleteMany()
  await prisma.marchandise.deleteMany()
  await prisma.tournee.deleteMany()
  await prisma.adresse.deleteMany()
  await prisma.chauffeur.deleteMany()
  await prisma.client.deleteMany()
  await prisma.user.deleteMany()

  // 2. Création d'un mot de passe haché commun pour les tests
  const passwordHash = bcrypt.hashSync('password123', 10)

  // ==========================
  // USERS
  // ==========================
  
  // 3. L'Admin
  const admin = await prisma.user.create({
    data: {
      email: 'admin@legendre.fr',
      password: passwordHash,
      role: 'ADMIN'
    }
  })
  console.log('👤 Admin créé :', admin.email)

  // 4. Le Chauffeur (User + Profil Chauffeur)
  const chauffeur = await prisma.user.create({
    data: {
      email: 'marcel@legendre.fr',
      password: passwordHash,
      role: 'CHAUFFEUR',
      chauffeur: {
        create: {
          nom: 'Cerdan',
          prenom: 'Marcel',
          telephone: '0612345678'
        }
      }
    },
    include: { chauffeur: true } // Pour récupérer l'ID du chauffeur ensuite
  })
  console.log('🚚 Chauffeur créé :', chauffeur.email)

  // 5. Le Client (User + Profil Client)
  const client = await prisma.user.create({
    data: {
      email: 'contact@supermarché.fr',
      password: passwordHash,
      role: 'CLIENT',
      client: {
        create: {
          nom: 'Supermarché du coin',
          telephone: '0198765432'
        }
      }
    },
    include: { client: true }
  })
  console.log('🏬 Client créé :', client.email)

  // ==========================
  // DONNÉES MÉTIERS
  // ==========================

  // 6. Créer une adresse
  const adresse = await prisma.adresse.create({
    data: {
      rue: '15 Rue de la Paix',
      ville: 'Paris',
      code_postal: '75002',
      pays: 'France'
    }
  })

  // 7. Créer une tournée pour notre chauffeur
  const tournee = await prisma.tournee.create({
    data: {
      date: new Date(),
      chauffeurId: chauffeur.chauffeur.id
    }
  })

  // 8. Assigner une livraison à cette tournée
  await prisma.livraison.create({
    data: {
      heure_prevue: new Date(new Date().setHours(14, 30, 0)),
      statut: 'EN_ATTENTE',
      tourneeId: tournee.id,
      clientId: client.client.id,
      adresseId: adresse.id
    }
  })
  
  console.log('📦 Données métiers (Tournée, Livraison, Adresse) créées !')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    console.log('✨ Seeding terminé !')
  })