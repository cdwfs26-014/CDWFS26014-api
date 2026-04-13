const { PrismaClient } = require('@prisma/client')
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3')
require('dotenv').config() // Pour s'assurer qu'il lit bien ton fichier .env

// 1. On donne l'URL de la base de données à l'adaptateur
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || "file:./dev.db"
})

// 2. On injecte l'adaptateur dans Prisma
const prisma = new PrismaClient({ adapter })

module.exports = prisma