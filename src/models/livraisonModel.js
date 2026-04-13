let livraisons = []
let nextId = 1

function createLivraison(data) {
  const l = {
    id: nextId++,
    heure_prevue: data.heure_prevue,
    statut: "EN_ATTENTE",
    tourneeId: data.tourneeId,
    clientId: data.clientId,
    adresseId: data.adresseId
  }

  livraisons.push(l)
  return l
}

function findByTournee(tourneeId) {
  return livraisons.filter(l => l.tourneeId === Number(tourneeId))
}

function updateStatut(id, statut) {
  const l = livraisons.find(l => l.id === Number(id))
  if (!l) return null
  l.statut = statut
  return l
}

module.exports = { createLivraison, findByTournee, updateStatut }