import { useEffect, useMemo, useState } from "react"
import { fetchDashboardBudgetStatus } from "../services/dashboard.service"
import { fetchTransactions } from "../services/listTransaction.service"

export const useDashboard = () => {
    const [transactions, setTransactions] = useState([])
    const [budgets, setBudgets] = useState([])
    const [loading, setLoading] = useState(true)

    const month = new Date().getMonth() + 1
    const year = new Date().getFullYear()

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const [trxRes, budgetRes] = await Promise.all([
                    fetchTransactions({ month, year }),
                    fetchDashboardBudgetStatus({ month, year })
                ])

                setTransactions(trxRes.data || [])
                setBudgets(budgetRes.data || [])
            } catch (err) {
                console.error("Dashboard load error:", err)
            } finally {
                setLoading(false)
            }
        }

        loadDashboard()
    }, [month, year])

    // ===============================
    // SUMMARY
    // ===============================
    const summary = useMemo(() => {
        return transactions.reduce(
            (acc, trx) => {
                if (trx.type === "income") {
                    acc.totalIncome += trx.amount
                    acc.balance += trx.amount
                } else if (trx.type === "expense") {
                    acc.totalExpense += trx.amount
                    acc.balance -= trx.amount
                }
                return acc
            },
            { totalIncome: 0, totalExpense: 0, balance: 0 }
        )
    }, [transactions])

    // ===============================
    // GLOBAL BUDGET PERCENTAGE
    // ===============================
    const budgetPercentage = useMemo(() => {
        if (!budgets.length) return 0

        const totalUsed = budgets.reduce(
            (sum, b) => sum + (b.expense || 0),
            0
        )

        const totalLimit = budgets.reduce(
            (sum, b) => sum + (b.limit || 0),
            0
        )

        if (!totalLimit) return 0

        return Math.min(
            Math.round((totalUsed / totalLimit) * 100),
            100
        )
    }, [budgets])

    // ===============================
    // GLOBAL STATUS
    // ===============================
    const budgetStatusLabel = useMemo(() => {
        if (!budgets.length) return "Safe"

        if (budgets.some(b => b.status === "Over Budget")) return "Over Budget"
        if (budgets.some(b => b.status === "Warning")) return "Warning"

        return "Safe"
    }, [budgets])

    return {
        loading,
        summary,
        budgets,
        budgetPercentage,
        budgetStatusLabel
    }
}
