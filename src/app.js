const helmet = require('helmet')
const express = require('express')
const cors = require('cors')
const routes = require('./routes')
const swaggerUi = require('swagger-ui-express')
const swaggerSpec = require('./swagger')

const app = express()

app.use(cors())
app.use(express.json())

// La doc Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// On force le préfixe ici ! Comme ça, l'app et les tests seront synchronisés
app.use('/api/v1', routes)

module.exports = app