const rateLimit = require('express-rate-limit')

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Trop de tentatives. Réessayez dans 15 minutes.',
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => process.env.NODE_ENV === 'development'
})

const publicLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 100,
  message: 'Trop de requêtes. Réessayez plus tard.',
  standardHeaders: true,
  legacyHeaders: false
})

const authUserLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 500,
  message: 'Dépassement de quota.',
  standardHeaders: true,
  legacyHeaders: false
})

module.exports = {
  authLimiter,
  publicLimiter,
  authUserLimiter
}