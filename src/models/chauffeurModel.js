const UserModel = require('./userModel')

function findAll() {
  return UserModel.findAll().filter(u => u.role === 'chauffeur')
}

function findById(id) {
  const user = UserModel.findById(id)
  if (!user || user.role !== 'chauffeur') return null
  return user
}

module.exports = {
  findAll,
  findById
}