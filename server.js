// On importe l'application déjà toute configurée !
const app = require('./src/app') 

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}/api/v1`)
  console.log(`📚 Documentation Swagger sur http://localhost:${PORT}/api-docs`)
})