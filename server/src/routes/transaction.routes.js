const express = require('express')
const router = express.Router()
const controller = require('../controller/transaction.controller')
const auth = require('../middleware/auth.middleware')

router.use(auth)

router.post('/', controller.createTransaction)
router.get('/', controller.getAllTransactions)
router.get('/:id', controller.getTransactionById)
router.put('/:id', controller.updateTransaction)
router.delete('/:id', controller.deleteTransaction)

module.exports = router
