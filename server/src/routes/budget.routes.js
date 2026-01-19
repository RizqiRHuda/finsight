const express = require('express')
const router = express.Router()
const controller = require('../controller/budget.controller')
// const auth = require('../middleware/auth.middleware')

// router.use(auth)

router.post('/', controller.createBudget)
router.get('/', controller.getAllBudgets)
router.get('/:id', controller.getBudgetById)
router.put('/:id', controller.updateBudget)
router.delete('/:id', controller.deleteBudget)

module.exports = router
