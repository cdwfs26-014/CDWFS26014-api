const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const prisma = require('../prismaClient') // On importe Prisma

const JWT_SECRET = process.env.JWT_SECRET || 'changeme'

class AuthController {
  async register(req, res) {
    try {
      const { email, password, role, nom, prenom, telephone } = req.body;

      // 1. Vérifier si l'utilisateur existe déjà
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(409).json({ error: 'Cet email est déjà utilisé' });
      }

      // 2. Hacher le mot de passe 
      const salt = bcrypt.genSaltSync(10);
      const hashedPassword = bcrypt.hashSync(password, salt);

      // 3. Création de l'User
      const user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          role: role ? role.toUpperCase() : 'CLIENT'
        }
      });

      // 4. Création automatique du profil métier selon le rôle
      if (user.role === 'CHAUFFEUR') {
        await prisma.chauffeur.create({
          data: {
            userId: user.id,
            nom: nom || 'Nom par défaut',
            prenom: prenom || 'Prénom par défaut',
            telephone: telephone || '0000000000'
          }
        });
      } else if (user.role === 'CLIENT') {
        await prisma.client.create({
          data: {
            userId: user.id,
            nom: nom || 'Entreprise par défaut',
            telephone: telephone || '0000000000'
          }
        });
      }

      // On ne renvoie pas le mot de passe haché dans la réponse par sécurité
      const { password: _, ...userWithoutPassword } = user;
      res.status(201).json(userWithoutPassword);

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erreur lors de l’inscription' });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body

      const user = await prisma.user.findUnique({ where: { email } })
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' })
      }

      const match = bcrypt.compareSync(password, user.password)
      if (!match) {
        return res.status(401).json({ error: 'Invalid credentials' })
      }

      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: '8h' }
      )

      return res.json({ token })

    } catch (err) {
      return res.status(500).json({ error: 'Server error' })
    }
  }
}

module.exports = new AuthController()