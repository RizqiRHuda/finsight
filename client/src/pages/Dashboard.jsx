import { useState } from "react"
import StatCard from '../components/dashboard/StatCard'
import AnalyticsCard from '../components/dashboard/AnalyticsCard'
import Blueprint from '../components/dashboard/Blueprint'
import BudgetProgress from '../components/dashboard/BudgetProgress'
import { useDashboard } from '../hooks/useDashboard'
import ExpenseByCategory from '../components/dashboard/ExpenseByCategory'
import MonthYearPicker from "../components/dashboard/MonthYearPicker"
import ExpenseTrendChart from "../components/dashboard/ExpenseTrendChart"
import ExpensePredictionChart from "../components/dashboard/ExpensePredictionChart"

const Dashboard = () => {
  const { loading, summary, budgetPercentage, budgetStatusLabel } = useDashboard()

  // 🔹 State filter bulan & tahun
  const today = new Date()
  const [month, setMonth] = useState(today.getMonth() + 1)
  const [year, setYear] = useState(today.getFullYear())
  const [type, setType] = useState("daily")

  if (loading) {
    return (
      <div className="p-6 text-gray-500">
        Loading dashboard...
      </div>
    )
  }

  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          FinSight Dashboard
        </h2>
        <p className="text-sm text-gray-500">
          Personal finance overview & predictive insights
        </p>
      </div>


      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Balance"
          value={`Rp${summary.balance.toLocaleString("id-ID")}`}
          desc="Current month"
        />

        <StatCard
          title="Total Income"
          value={`Rp${summary.totalIncome.toLocaleString("id-ID")}`}
          desc="This month"
        />

        <StatCard
          title="Total Expense"
          value={`Rp${summary.totalExpense.toLocaleString("id-ID")}`}
          desc="This month"
        />

        <StatCard
          title="Budget Status"
          value={`${budgetPercentage}%`}
          desc={
            <BudgetProgress
              percentage={budgetPercentage}
              label={budgetStatusLabel}
            />
          }
        />
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_4fr] gap-6">
        {/* Expense by Category */}
        <AnalyticsCard title="Expense by Category" className="h-full">
          <div className="flex justify-end mb-4">
            <MonthYearPicker
              month={month}
              year={year}
              onMonthChange={setMonth}
              onYearChange={setYear}
            />
          </div>

          <Blueprint label="Pie Chart">
            <div className="h-[350px]">
              <ExpenseByCategory month={month} year={year} />
            </div>
          </Blueprint>
        </AnalyticsCard>


        <AnalyticsCard title="ML Expense Prediction">
          <Blueprint label="Next Month Forecast" height={340}>
            <ExpensePredictionChart />
          </Blueprint>
        </AnalyticsCard>


      </div>

      <div>
        <AnalyticsCard title="Daily / Monthly Trend" className="h-full">
          <div className="flex justify-end mb-4">
            <MonthYearPicker
              month={month}
              year={year}
              onMonthChange={setMonth}
              onYearChange={setYear}
              showMonth={type === "daily"}
            />
          </div>
          <Blueprint label="Line Chart">
            <div className="h-[350px]">
              <ExpenseTrendChart month={month} year={year} type={type} onTypeChange={setType} />
            </div>
          </Blueprint>
        </AnalyticsCard>
      </div>
    </div>
  )
}

export default Dashboard
