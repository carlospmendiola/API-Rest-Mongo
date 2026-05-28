const pool = require('../utils/pgConect')
const { queriesUser } = require('./queries')


const getUserByEmail = async (email)=> {
  try {
    const result = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email])
    console.log(result.rows)
    return (result.rows)
  }catch {

  } finally {
    
  }
} 

const createUserModel = async (nombre, email, hashedPassword) => {
  try{  
    const newUser = await pool.query(queriesUser.createUser, [nombre, email, hashedPassword])
    console.log({newUser})
    return (newUser.rows)
  }catch {

  }finally {

  }

}

module.exports = {
  getUserByEmail,
  createUserModel
}
