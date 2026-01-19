const budgetService = require('../services/budget.service')

exports.createBudget = async (req, res, next) => {
    try {
        const budget = await budgetService.createBudget(
            req.body,
            req.user.id
        )

        res.status(201).json({
            success: true,
            message: 'Budget berhasil dibuat',
            data: budget
        })
    } catch (error) {
        next(error)
    }
}

exports.getAllBudgets = async (req, res, next) => {
    try {
        const result = await budgetService.getAllBudgets(
            req.user.id,
            req.query
        )

        res.status(200).json({
            success: true,
            data: result.data,
            pagination: result.pagination
        })
    } catch (error) {
        next(error)
    }
}

exports.getBudgetById = async (req, res, next) => {
    try {
        const budget = await budgetService.getBudgetById(
            req.params.id,
            req.user.id
        )

        res.status(200).json({
            success: true,
            data: budget
        })
    } catch (error) {
        next(error)
    }
}

exports.updateBudget = async (req, res, next) => {
    try {
        const allowedFields = ['month', 'year', 'category', 'limit', 'alertThreshold']
        const updateData = {}

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field]
            }
        }

        const budget = await budgetService.updateBudget(
            req.params.id,
            updateData,
            req.user.id
        )

        res.status(200).json({
            success: true,
            message: 'Budget berhasil diupdate',
            data: budget
        })
    } catch (error) {
        next(error)
    }
}

exports.deleteBudget = async (req, res, next) => {
    try {
        await budgetService.softDeleteBudget(
            req.params.id,
            req.user.id
        )

        res.status(200).json({
            success: true,
            message: 'Budget berhasil dihapus'
        })
    } catch (error) {
        next(error)
    }
}
