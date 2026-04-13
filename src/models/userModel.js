let users = []
let nextId = 1

function createUser({ email, passwordHash, role }) {
  const user = {
    id: nextId++,
    email,
    passwordHash,
    role
  }

  users.push(user)

  return {
    id: user.id,
    email: user.email,
    role: user.role
  }
}

function findByEmail(email) {
  return users.find(u => u.email === email)
}

function findById(id) {
  return users.find(u => u.id === Number(id))
}

function findAll() {
  return users.map(u => ({
    id: u.id,
    email: u.email,
    role: u.role
  }))
}

module.exports = {
  createUser,
  findByEmail,
  findById,
  findAll
}