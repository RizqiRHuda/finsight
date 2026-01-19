const express = require('express')
const router = express.Router()
const controller = require('../controller/prediction.controller')


router.get('/', controller.getPredictionData)

module.exports = router
