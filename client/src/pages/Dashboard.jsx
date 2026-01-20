import StatCard from '../components/dashboard/StatCard'
import AnalyticsCard from '../components/dashboard/AnalyticsCard'
import Blueprint from '../components/dashboard/Blueprint'
import BudgetProgress from '../components/dashboard/BudgetProgress'
import { useDashboard } from '../hooks/useDashboard'

const Dashboard = () => {
  const { loading, summary, budgetPercentage, budgetStatusLabel } = useDashboard()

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
