const express = require('express')
const router = express.Router()

const controller = require('../controller/auth.controller')
const registerMiddleware = require('../middleware/register.middleware')
const auth = require('../middleware/auth.middleware')
const role = require('../middleware/role.middleware')

// PUBLIC
router.post('/register', registerMiddleware, controller.register)
router.post('/login', controller.login)
router.post('/refresh', controller.refreshToken)
router.post('/logout', controller.logout)


router.get('/me', auth, controller.me)

module.exports = router
