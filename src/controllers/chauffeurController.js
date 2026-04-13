// chauffeurController.js
const prisma = require('../prismaClient')

class ChauffeurController {
  async getAll(req, res) {
    try {
      const chauffeurs = await prisma.chauffeur.findMany({
        include: { user: { select: { email: true, role: true } } }
      })
      res.json(chauffeurs)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

  async getById(req, res) {
    try {
      const chauffeur = await prisma.chauffeur.findUnique({
        where: { id: req.params.id },
        include: { user: { select: { email: true } }, tournees: true }
      })

      if (!chauffeur) {
        return res.status(404).json({ error: 'Chauffeur not found' })
      }

      res.json(chauffeur)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }
}

module.exports = new ChauffeurController()