let links = []

function add({ livraisonId, marchandiseId, quantite }) {
  links.push({ livraisonId, marchandiseId, quantite })
}

function findByLivraison(livraisonId) {
  return links.filter(l => l.livraisonId === Number(livraisonId))
}

module.exports = { add, findByLivraison }