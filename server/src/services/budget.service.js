const Budget = require('../model/budget.model')

exports.createBudget = async (data, userId) => {
    return await Budget.create({
        ...data,
        user: userId
    })
}

exports.getAllBudgets = async (userId, query = {}) => {
    const page = Math.max(parseInt(query.page) || 1, 1)
    const limit = Math.max(parseInt(query.limit) || 10, 1)
    const skip = (page - 1) * limit

    const {
        search,
        startDate,
        endDate
    } = query

    const filter = {
        user: userId,
        isDeleted: false
    }

    if (search) {
        filter.category = {
            $regex: search,
            $options: 'i'
        }
    }

    if (startDate || endDate) {
        filter.createdAt = {}
        if (startDate) filter.createdAt.$gte = new Date(startDate)
        if (endDate) filter.createdAt.$lte = new Date(endDate)
    }

    const [data, total] = await Promise.all([
        Budget.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        Budget.countDocuments(filter)
    ])

    return {
        data,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        }
    }
}

exports.getBudgetById = async (id, userId) => {
    const budget = await Budget.findOne({
        _id: id,
        user: userId,

    })

    if (!budget) {
        const error = new Error('Budget tidak ditemukan')
        error.statusCode = 404
        throw error
    }

    return budget
}

exports.updateBudget = async (id, data, userId) => {
    const budget = await Budget.findOneAndUpdate(
        { _id: id, user: userId, isDeleted: false },
        data,
        { new: true }
    )

    if (!budget) {
        const error = new Error("Budget tidak ditemukan")
        error.statusCode = 404
        throw error
    }

    return budget
}

exports.softDeleteBudget = async (id, userId) => {
    const budget = await Budget.findOneAndUpdate(
        { _id: id, user: userId, isDeleted: false },
        { isDeleted: true },
        { new: true }
    )

    if (!budget) {
        const error = new Error('Budget tidak ditemukan')
        error.statusCode = 404
        throw error
    }

    return budget
}