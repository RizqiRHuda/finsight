const express = require('express')
const router = express.Router()
const controller = require('../controller/dashboard.controller')


router.get('/', controller.getDashboardBudgetStatus)

module.exports = router