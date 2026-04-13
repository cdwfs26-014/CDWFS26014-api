let adresses = []
let nextId = 1

function create(data) {
  const a = { id: nextId++, ...data }
  adresses.push(a)
  return a
}

function findAll() {
  return adresses
}

function findById(id) {
  return adresses.find(a => a.id === Number(id))
}

module.exports = {
  create,
  findAll,
  findById
}