const prisma = require('../prismaClient')

class LivraisonController {

  async getByTournee(req, res) {
    try {
      const livraisons = await prisma.livraison.findMany({
        where: { tourneeId: req.params.id },
        include: { client: true, adresse: true }
      })
      res.json(livraisons)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

async updateStatut(req, res) {
    try {
      const { statut } = req.body
      const livraisonId = req.params.id
      const userId = req.user.userId

      // 1. Récupérer la livraison avec sa tournée associée
      const livraison = await prisma.livraison.findUnique({
        where: { id: livraisonId },
        include: { tournee: true }
      })

      if (!livraison) {
        return res.status(404).json({ error: 'Livraison non trouvée' })
      }

      // 2. Récupérer le profil du chauffeur qui fait la requête
      const chauffeur = await prisma.chauffeur.findUnique({
        where: { userId: userId }
      })

      if (!chauffeur) {
        return res.status(403).json({ error: 'Profil chauffeur introuvable' })
      }

      // 3. VÉRIFICATION DE SÉCURITÉ CRUCIALE (Anti-IDOR)
      // Si la tournée de cette livraison n'appartient pas à ce chauffeur -> DEHORS !
      if (livraison.tournee.chauffeurId !== chauffeur.id) {
        return res.status(403).json({ error: 'Accès interdit : Cette livraison n\'appartient pas à votre tournée.' })
      }

      // 4. Si c'est bien son colis, on met à jour
      const updated = await prisma.livraison.update({
        where: { id: livraisonId },
        data: { statut }
      })

      res.json(updated)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

  // 👇 La méthode manquante pour la création (Admin)
  async create(req, res) {
    try {
      const { heure_prevue, tourneeId, clientId, adresseId } = req.body

      if (!tourneeId || !clientId || !adresseId) {
        return res.status(400).json({ error: 'Champs obligatoires manquants' })
      }

      const livraison = await prisma.livraison.create({
        data: {
          heure_prevue: heure_prevue ? new Date(heure_prevue) : null,
          tourneeId,
          clientId,
          adresseId
        }
      })

      res.status(201).json(livraison)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

  // 👇 La méthode manquante pour le client connecté
  async getMyLivraisons(req, res) {
    try {
      // 1. On trouve d'abord le profil "Client" lié à cet "User"
      const client = await prisma.client.findUnique({
        where: { userId: req.user.userId }
      })

      if (!client) {
        return res.status(403).json({ error: 'Profil client introuvable' })
      }

      // 2. On récupère ses livraisons
      const livraisons = await prisma.livraison.findMany({
        where: { clientId: client.id },
        include: { adresse: true, tournee: true }
      })

      res.json(livraisons)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }
}

module.exports = new LivraisonController()