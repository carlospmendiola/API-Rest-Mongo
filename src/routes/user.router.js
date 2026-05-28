const express = require('express')
const { check } = require('express-validator')

const { createUser, loginUser, renewToken} = require('../controllers/auth.controllers')

const validateInputs = require('../middlewares/validateImputs')
const validateJWT = require('../middlewares/validarJWT')

const router = express.Router()

router.post('/new', [validateInputs], createUser)
router.post('/', [validateInputs ], loginUser)
router.get('/renew', /*validateJWT,*/ renewToken)


module.exports = router