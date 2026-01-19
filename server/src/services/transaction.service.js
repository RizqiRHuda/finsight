const { default: mongoose } = require('mongoose')
const Transaction = require('../model/transaction.model')

exports.createTransaction = async (data, userId) => {
    return await Transaction.create({
        ...data,
        user: userId
    })
}

exports.getAllTransactions = async (userId, query = {}) => {
    const {
        page = 1,
        limit = 10,
        search,
        type,
        startDate,
        endDate
    } = query

    const filter = {
        user: userId,
        isDeleted: false
    }

    if (type) {
        filter.type = type
    }

    if (search) {
        filter.$or = [
            { category: { $regex: search, $options: 'i' } },
            { note: { $regex: search, $options: 'i' } }
        ]
    }

    if (startDate || endDate) {
        filter.date = {}
        if (startDate) filter.date.$gte = new Date(startDate)
        if (endDate) filter.date.$lte = new Date(endDate)
    }

    const pageNum = Number(page)
    const limitNum = Number(limit)
    const skip = (pageNum - 1) * limitNum

    const [data, total] = await Promise.all([
        Transaction.find(filter)
            .sort({ date: -1 })
            .skip(skip)
            .limit(limitNum),

        Transaction.countDocuments(filter)
    ])

    return {
        data,
        pagination: {
            total,
            page: pageNum,
            limit: limitNum,
            totalPages: Math.ceil(total / limitNum)
        }
    }
}


exports.getTransactionById = async (id, userId) => {
    const transaction = await Transaction.findOne({
        _id: id,
        user: userId,
        isDeleted: false
    })

    if (!transaction) {
        const error = new Error('Transaksi tidak ditemukan')
        error.statusCode = 404
        throw error
    }

    return transaction
}


exports.updateTransaction = async (id, data, userId) => {
    const transaction = await Transaction.findOneAndUpdate(
        { _id: id, user: userId, isDeleted: false },
        data,
        { new: true }
    )

    if (!transaction) {
        const error = new Error('Transaksi tidak ditemukan')
        error.statusCode = 404
        throw error
    }

    return transaction
}

// SOFT DELETE
exports.softDeleteTransaction = async (id, userId) => {
    const transaction = await Transaction.findOneAndUpdate(
        { _id: id, user: userId, isDeleted: false },
        { isDeleted: true },
        { new: true }
    )

    if (!transaction) {
        const error = new Error('Transaksi tidak ditemukan')
        error.statusCode = 404
        throw error
    }

    return transaction
}
exports.getMonthlyExpenseAggregation = async (userId) => {
    return await Transaction.aggregate([
        {
            $match: {
                user: new mongoose.Types.ObjectId(userId),
                type: 'expense',
                isDeleted: false
            }
        },
        {
            $group: {
                _id: {
                    year: { $year: '$date' },
                    month: { $month: '$date' }
                },
                total_expense: { $sum: '$amount' }
            }
        },
        {
            $sort: {
                '_id.year': 1,
                '_id.month': 1
            }
        },
        {
            $project: {
                _id: 0,
                month: {
                    $concat: [
                        { $toString: '$_id.year' },
                        '-',
                        {
                            $cond: [
                                { $lt: ['$_id.month', 10] },
                                { $concat: ['0', { $toString: '$_id.month' }] },
                                { $toString: '$_id.month' }
                            ]
                        }
                    ]
                },
                total_expense: 1
            }
        }
    ])
}
