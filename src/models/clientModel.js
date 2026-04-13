let clients = []
let nextId = 1

function createClient(data) {
  const c = { id: nextId++, ...data }
  clients.push(c)
  return c
}

function findById(id) {
  return clients.find(c => c.id === Number(id))
}

module.exports = { createClient, findById }