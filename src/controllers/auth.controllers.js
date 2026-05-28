const { getUserByEmail,createUserModel } = require('../models/usuario.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');

const createUser = async (req, res) => {
  try {
    // recoger el email y password del req.body
    const { nombre, email, password } = req.body
    const usuario = await getUserByEmail (email)
    if (usuario.length > 0) {
      
      res.status(403).json(
        {
        ok: false,
        msg: 'Ya existe un email',
        }
      )
      return
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = await createUserModel (nombre, email, hashedPassword)
    const id = newUser.id_
    console.log({newUser})
    const token = jwt.sign({ id }, process.env.JWT_SECRET,{ expiresIn: '1h' })
    
    res.status(201).json(
      {
        ok: true,
        msg: 'usuario registrado',
        user: newUser,
        token
      }
    )
  } catch (error) {
    console.log(error)
      res.status(500).json(
        {
          ok: false,
          msg: 'Error del servidor'
        }
    
  )
  }
}

const loginUser = (req, res) => {}
const renewToken = (req, res) => {}

module.exports = { createUser, loginUser, renewToken }