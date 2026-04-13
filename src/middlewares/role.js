const checkRole = (requiredRole) => {
  return (req, res, next) => {
    // Vérification de sécurité : on s'assure que le token a bien été lu avant
    if (!req.user || !req.user.role) {
      return res.status(401).json({ error: 'Non authentifié' })
    }

    // On passe tout en minuscules pour comparer sans problème de casse !
    const userRole = req.user.role.toLowerCase()
    const roleToCheck = requiredRole.toLowerCase()

    if (userRole !== roleToCheck) {
      return res.status(403).json({ error: 'Accès interdit. Rôle insuffisant.' })
    }

    next()
  }
}

module.exports = checkRole