const prisma = require('../prismaClient')

class TourneeController {

  // Chauffeur voit ses tournées
  async getMyTournees(req, res) {
    try {
      // 1. On récupère le profil chauffeur lié à l'utilisateur connecté
      const chauffeur = await prisma.chauffeur.findUnique({
        where: { userId: req.user.userId }
      })

      if (!chauffeur) {
        return res.status(403).json({ error: 'Profil chauffeur introuvable' })
      }

      // 2. On récupère ses tournées
      const tournees = await prisma.tournee.findMany({
        where: { chauffeurId: chauffeur.id },
        // Bonus Prisma : on inclut les livraisons rattachées en une seule requête !
        include: { livraisons: true } 
      })

      res.json(tournees)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

  // Admin crée une tournée
  async create(req, res) {
    try {
      const { date, chauffeurId } = req.body

      if (!date || !chauffeurId) {
        return res.status(400).json({ error: 'Missing fields' })
      }

      const tournee = await prisma.tournee.create({
        data: {
          date: new Date(date), // S'assurer que c'est un format Date valide
          chauffeurId
        }
      })

      res.status(201).json(tournee)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

    async getById(req, res) {
        try {
        const tournee = await prisma.tournee.findUnique({
            where: { id: req.params.id },
            include: { livraisons: true }
        })

        if (!tournee) return res.status(404).json({ error: 'Tournee non trouvée' })

        // Si l'utilisateur est un chauffeur, on vérifie que c'est SA tournée
        if (req.user.role === 'CHAUFFEUR') {
            const chauffeur = await prisma.chauffeur.findUnique({ where: { userId: req.user.userId } })
            if (tournee.chauffeurId !== chauffeur.id) {
            return res.status(403).json({ error: 'Accès interdit à cette tournée' })
            }
        }

        res.json(tournee)
        } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' })
        }
    }
}

module.exports = new TourneeController()