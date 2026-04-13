let tournees = []
let nextId = 1

function createTournee({ date, chauffeurId }) {
  const t = { id: nextId++, date, chauffeurId }
  tournees.push(t)
  return t
}

function findByChauffeur(chauffeurId) {
  return tournees.filter(t => t.chauffeurId === chauffeurId)
}

function findById(id) {
  return tournees.find(t => t.id === Number(id))
}

module.exports = { createTournee, findByChauffeur, findById }