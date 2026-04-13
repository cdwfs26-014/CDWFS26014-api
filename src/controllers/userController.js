const prisma = require('../prismaClient')

class UserController {
  async getAllUsers(req, res) {
    try {
      const users = await prisma.user.findMany({
        select: { id: true, email: true, role: true } // Exclusion du password !
      })
      res.json(users)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

  async getUserById(req, res) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.params.id },
        select: { id: true, email: true, role: true }
      })

      if (!user) {
        return res.status(404).json({ error: 'User not found' })
      }

      res.json(user)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }

  async profile(req, res) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user.userId },
        select: { id: true, email: true, role: true, chauffeur: true, client: true }
      })

      if (!user) {
        return res.status(404).json({ error: 'User not found' })
      }

      res.json(user)
    } catch (error) {
      res.status(500).json({ error: 'Erreur serveur' })
    }
  }
}

module.exports = new UserController()