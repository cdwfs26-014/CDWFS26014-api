// clientController.js
const prisma = require('../prismaClient')

class ClientController {
  async getById(req, res) {
    try {
      const client = await prisma.client.findUnique({
        where: { id: req.params.id },
        include: { user: { select: { email: true } }, livraisons: true }
      })

      if (!client) {
        return res.status(404).json({ error: 'Client not found' })
      }

      res.json(client)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }
    async getAll(req, res) {
        try {
            const clients = await prisma.client.findMany({
            include: {
                user: {
                select: { email: true }
                }
            }
            })
            res.json(clients)
        } catch (error) {
            res.status(500).json({ error: 'Erreur lors de la récupération des clients' })
        }
    }
}


module.exports = new ClientController()