const prisma = require('../prismaClient')

class MarchandiseController {
  async getAll(req, res) {
    try {
      const marchandises = await prisma.marchandise.findMany()
      res.json(marchandises)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

  async create(req, res) {
    try {
      const { nom, poids, volume } = req.body

      if (!nom || poids === undefined || volume === undefined) {
        return res.status(400).json({ error: 'Missing name, poids or volume' })
      }

      const m = await prisma.marchandise.create({
        data: { 
          nom, 
          poids: parseFloat(poids), 
          volume: parseFloat(volume) 
        }
      })

      res.status(201).json(m)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }
}

module.exports = new MarchandiseController()