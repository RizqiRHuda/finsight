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

const getExpenseByCategory = async ({ userId, month, year }) => {
    const startDate = new Date(year, month - 1, 1)
    const endDate = new Date(year, month, 1)

    const userObjectId = new mongoose.Types.ObjectId(userId)

    return Transaction.aggregate([
        {
            $match: {
                user: userObjectId,   // ✅ ObjectId
                type: "expense",
                isDeleted: false,
                date: {
                    $gte: startDate,
                    $lt: endDate,
                },
            },
        },
        {
            $group: {
                _id: "$category",
                total: { $sum: "$amount" },
            },
        },
        {
            $project: {
                _id: 0,
                id: "$_id",
                value: "$total",
                label: "$_id",
            },
        },
    ])
}

const getExpenseTrend = async ({ userId, type, month, year }) => {
    let match = {
        user: new mongoose.Types.ObjectId(userId),
        type: "expense",
        isDeleted: false
    }

    let group = {}
    let sort = {}

    if (type === "daily") {
        const startDate = new Date(year, month - 1, 1)
        const endDate = new Date(year, month, 1)

        match.date = { $gte: startDate, $lt: endDate }

        group = {
            _id: { day: { $dayOfMonth: "$date" } },
            total: { $sum: "$amount" }
        }

        sort = { "_id.day": 1 }
    }

    if (type === "monthly") {
        const startDate = new Date(year, 0, 1)
        const endDate = new Date(year + 1, 0, 1)

        match.date = { $gte: startDate, $lt: endDate }

        group = {
            _id: { month: { $month: "$date" } },
            total: { $sum: "$amount" }
        }

        sort = { "_id.month": 1 }
    }

    return Transaction.aggregate([
        { $match: match },
        { $group: group },
        { $sort: sort }
    ])
}

module.exports = {
    getBudgetStatusByMonth,
    getExpenseByCategory,
    getExpenseTrend
}