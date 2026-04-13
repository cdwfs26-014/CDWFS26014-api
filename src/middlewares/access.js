function onlySelfOrAdmin() {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    if (req.user.role === 'admin') {
      return next()
    }

    // user ne peut accéder qu'à ses données
    req.isSelfAccess = true
    next()
  }
}

module.exports = onlySelfOrAdmin