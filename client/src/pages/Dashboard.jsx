import StatCard from '../components/dashboard/StatCard'
import AnalyticsCard from '../components/dashboard/AnalyticsCard'
import Blueprint from '../components/dashboard/Blueprint'
import { useEffect, useState } from 'react'
import { fetchTransactions } from '../services/listTransaction.service'

const Dashboard = () => {
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
    const loadData = async () => {
      const res = await fetchTransactions({
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear()
      })
   console.log(res);
   
      setTransactions(res.data)
    }

    loadData()
  }, [])

  const totalBalance = transactions.reduce((total, trx) => {
    return trx.type === "income" ? total + trx.amount : total - trx.amount
  }, 0)

  const totalIncome = transactions.reduce((total, trx) => trx.type === "income" ? total + trx.amount : ' ', 0)
  const totalExpense = transactions.reduce((total, trx) => trx.type === "expense" ? total - trx.amount : '', 0)
  console.log("totalExpense", totalExpense);

  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          FinSight Dashboard
        </h2>
        <p className="text-sm text-gray-500">
          Personal finance overview & predictive insights
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Balance" value={`Rp${totalBalance.toLocaleString("id-ID")}`} desc="Current month" />
        <StatCard title="Total Income" value={`Rp${totalIncome.toLocaleString("id-ID")}`} desc="This month" />
        <StatCard title="Total Expense" value={`Rp${totalExpense.toLocaleString("id-ID")}`} desc="This month" />
        <StatCard title="Budget Status" value="— %" desc="Used" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <AnalyticsCard title="Expense by Category">
          <Blueprint label="Pie Chart" />
        </AnalyticsCard>

        <AnalyticsCard title="Daily / Monthly Trend">
          <Blueprint label="Line Chart" />
        </AnalyticsCard>

        <AnalyticsCard title="ML Expense Prediction">
          <Blueprint label="Next Month Forecast" />
        </AnalyticsCard>
      </div>
    </div>
  )
}

export default Dashboard
