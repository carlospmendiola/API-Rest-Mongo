const queriesUser = {
  getUserByEmail:'SELECT * FROM usuarios WHERE email = $1',
  createUser: 'INSERT INTO usuarios (nombre, email, password) VALUES ($1, $2, $3) RETURNING *'
}

const queriesServicios = {

}

module.exports = {
  queriesUser,
  queriesServicios
}