const prisma = require('../prismaClient')

class AdresseController {
  async getAll(req, res) {
    try {
      const adresses = await prisma.adresse.findMany()
      res.json(adresses)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

  async getById(req, res) {
    try {
      const adresse = await prisma.adresse.findUnique({
        where: { id: req.params.id }
      })

      if (!adresse) {
        return res.status(404).json({ error: 'Adresse not found' })
      }

      res.json(adresse)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

  async create(req, res) {
    try {
      const { rue, ville, code_postal, pays } = req.body

      if (!rue || !ville || !code_postal || !pays) {
        return res.status(400).json({ error: 'Missing fields' })
      }

      const adresse = await prisma.adresse.create({
        data: { rue, ville, code_postal, pays }
      })

      res.status(201).json(adresse)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }
}

module.exports = new AdresseController()