let marchandises = []
let nextId = 1

function create(data) {
  const m = { id: nextId++, ...data }
  marchandises.push(m)
  return m
}

function findAll() {
  return marchandises
}

module.exports = { create, findAll }