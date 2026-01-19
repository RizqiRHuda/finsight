const transactionService = require('../services/transaction.service')

exports.createTransaction = async (req, res, next) => {
    try {
        const transaction = await transactionService.createTransaction(
            req.body,
            req.user.id
        )

        res.status(201).json({
            success: true,
            message: 'Transaksi berhasil dibuat',
            data: transaction
        })
    } catch (err) {
        next(err)
    }
}

exports.getAllTransactions = async (req, res, next) => {
    try {
        const transactions = await transactionService.getAllTransactions(
            req.user.id,
            req.query
        )

        res.status(200).json({
            success: true,
            data: transactions.data,
            pagination: transactions.pagination
        })
    } catch (err) {
        next(err)
    }
}

exports.getTransactionById = async (req, res, next) => {
    try {
        const transaction = await transactionService.getTransactionById(
            req.params.id,
            req.user.id
        )

        res.status(200).json({
            success: true,
            data: transaction
        })
    } catch (err) {
        next(err)
    }
}

exports.updateTransaction = async (req, res, next) => {
    try {
        const allowedFields = ['type', 'category', 'amount', 'date', 'note']

        const filteredBody = {}
        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                filteredBody[field] = req.body[field]
            }
        })

        const transaction = await transactionService.updateTransaction(
            req.params.id,
            filteredBody,
            req.user.id
        )

        res.status(200).json({
            success: true,
            message: 'Transaksi berhasil diupdate',
            data: transaction
        })
    } catch (err) {
        next(err)
    }
}

exports.deleteTransaction = async (req, res, next) => {
    try {
        await transactionService.softDeleteTransaction(
            req.params.id,
            req.user.id
        )

        res.status(200).json({
            success: true,
            message: 'Transaksi berhasil dihapus'
        })
    } catch (err) {
        next(err)
    }
}
