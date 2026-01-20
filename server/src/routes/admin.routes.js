const express = require('express')
const router = express.Router()

const auth = require('../middleware/auth.middleware')
const role = require('../middleware/role.middleware')

const transactionRoutes = require('./transaction.routes')
const budgetRoutes = require('./budget.routes')
const predictionRoutes = require('./prediction.route')
const dashboardRoutes = require('./dashboard.routes')

router.use(auth, role('admin'))

router.use('/transaction', transactionRoutes)
router.use('/budget', budgetRoutes)
router.use('/prediction', predictionRoutes)
router.use('/budget-status', dashboardRoutes)

module.exports = router
