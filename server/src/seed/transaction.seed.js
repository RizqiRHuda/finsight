require('dotenv').config()
const mongoose = require('mongoose')
const Transaction = require('../model/transaction.model')

// ===== CONFIG =====
const USER_ID = new mongoose.Types.ObjectId('6954da9fba56067177bdf441')


const START = new Date('2025-10-01')
const END = new Date('2026-02-03')

const MONTHLY_COUNT = 35

const EXPENSE_CATEGORIES = ['food', 'traveling']

// ===== HELPERS =====
function randomAmount(type) {
    if (type === 'income') return 5000000
    return Math.floor(Math.random() * 300000) + 20000
}

function randomCategory(type) {
    return type === 'income'
        ? 'salary'
        : EXPENSE_CATEGORIES[Math.floor(Math.random() * EXPENSE_CATEGORIES.length)]
}

// ===== MAIN =====
async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('MongoDB connected')

        const docs = []
        let current = new Date(START)

        while (current <= END) {
            const year = current.getFullYear()
            const month = current.getMonth()

            const limit =
                year === 2026 && month === 1 ? 5 : MONTHLY_COUNT // Februari dikit

            for (let i = 0; i < limit; i++) {
                const isIncome = i === 0

                docs.push({
                    user: USER_ID,
                    type: isIncome ? 'income' : 'expense',
                    category: randomCategory(isIncome ? 'income' : 'expense'),
                    amount: randomAmount(isIncome ? 'income' : 'expense'),
                    date: new Date(year, month, Math.floor(Math.random() * 28) + 1),
                    note: isIncome ? 'salary' : '-',
                    isDeleted: false
                })
            }

            current.setMonth(month + 1)
        }

        await Transaction.insertMany(docs)
        console.log(`Inserted ${docs.length} transactions`)

        process.exit()
    } catch (err) {
        console.error(err)
        process.exit(1)
    }
}

seed()
