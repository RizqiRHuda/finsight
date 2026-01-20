const mongoose = require("mongoose")
const Budget = require('../model/budget.model')
const Transaction = require('../model/transaction.model')

const getBudgetStatusByMonth = async (userId, month, year) => {
    const userObjectId = new mongoose.Types.ObjectId(userId)

    const budgets = await Budget.find({
        user: userObjectId,
        month,
        year,
        isDeleted: false
    })

    const results = []

    for (const budget of budgets) {
        const expenseAgg = await Transaction.aggregate([
            {
                $match: {
                    user: userObjectId,
                    type: "expense",
                    category: budget.category,
                    isDeleted: false,
                    date: {
                        $gte: new Date(year, month - 1, 1),
                        $lt: new Date(year, month, 1)
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: "$amount" }
                }
            }
        ])

        const totalExpense = expenseAgg[0]?.total || 0
        const ratio = budget.limit > 0 ? totalExpense / budget.limit : 0

        let status = "Safe"
        if (ratio >= 1) status = "Over Budget"
        else if (ratio >= budget.alertThreshold) status = "Warning"

        results.push({
            category: budget.category,
            limit: budget.limit,
            expense: totalExpense,
            usedPercentage: Math.round(ratio * 100),
            status
        })
    }

    return results
}

module.exports = {
    getBudgetStatusByMonth
}
