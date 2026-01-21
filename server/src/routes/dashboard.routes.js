const express = require('express')
const router = express.Router()
const controller = require('../controller/dashboard.controller')


router.get('/budget-status', controller.getDashboardBudgetStatus)
router.get('/expense-by-category', controller.expenseByCategory)
router.get('/expense-trend', controller.getExpenseTrend)

module.exports = router