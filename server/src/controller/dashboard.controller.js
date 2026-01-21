const dashboardService = require('../services/dashboard.service')

const getDashboardBudgetStatus = async (req, res, next) => {
    try {
        const now = new Date()

        const month = Number(req.query.month) || now.getMonth() + 1
        const year = Number(req.query.year) || now.getFullYear()

        const data = await dashboardService.getBudgetStatusByMonth(
            req.user.id,
            month,
            year
        )

        res.json({ success: true, data })
    } catch (err) {
        next(err)
    }
}

const expenseByCategory = async (req, res) => {
    const { month, year } = req.query

    const data = await dashboardService.getExpenseByCategory({
        userId: req.user.id,
        month: Number(month),
        year: Number(year),
    })

    res.json({ success: true, data })
}

const getExpenseTrend = async (req, res, next) => {
    try {
        const { type, month, year } = req.query
        const userId = req.user.id

        if (!type || !year || (type === "daily" && !month)) {
            const error = new Error("Invalid query parameter")
            error.status = 400
            throw error
        }

        const data = await dashboardService.getExpenseTrend({
            userId,
            type,
            month: month ? Number(month) : null,
            year: Number(year)
        })

        return res.status(200).json({
            success: true,
            data
        })
    } catch (err) {
        next(err)
    }
}


module.exports = { getDashboardBudgetStatus, expenseByCategory, getExpenseTrend }

