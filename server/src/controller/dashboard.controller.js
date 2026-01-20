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

module.exports = { getDashboardBudgetStatus }

