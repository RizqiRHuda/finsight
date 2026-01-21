import { ResponsiveLine } from "@nivo/line"
import { useState } from "react"
import { useExpenseTrend } from "../../hooks/useExpenseTrend"
import ExpenseTrendFilter from "./ExpenseTrendFilter"

const ExpenseTrendChart = ({ month, year }) => {
  const [type, setType] = useState("daily")
  const { data, loading } = useExpenseTrend({ type, month, year })

  const isMobile = window.innerWidth < 640

  return (
    <div className="w-full h-full flex flex-col gap-2">
      
      {/* Filter */}
      <div className="flex justify-end">
        <ExpenseTrendFilter
          type={type}
          onTypeChange={setType}
        />
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-[260px]">
        {loading ? (
          <div className="h-full flex items-center justify-center text-gray-400 text-sm">
            Loading trend...
          </div>
        ) : (
          <ResponsiveLine
            data={data}

            margin={{
              top: 20,
              right: 20,
              bottom: isMobile ? 40 : 50,
              left: isMobile ? 45 : 60
            }}

            xScale={{ type: "point" }}

            yScale={{
              type: "linear",
              min: 0,
              stacked: false
            }}

            axisBottom={{
              tickSize: 5,
              tickPadding: 5,
              tickRotation: isMobile ? -30 : 0,
              legend: type === "daily" ? "Day" : "Month",
              legendOffset: 32,
              legendPosition: "middle"
            }}

            axisLeft={{
              tickSize: 5,
              tickPadding: 5,
              legend: "Expense (Rp)",
              legendOffset: -45,
              legendPosition: "middle",
              format: value =>
                value >= 1000000
                  ? `${value / 1000000}jt`
                  : value >= 1000
                  ? `${value / 1000}k`
                  : value
            }}

            curve="monotoneX"

            enablePoints={!isMobile}
            pointSize={8}
            pointBorderWidth={2}

            useMesh

            enableGridX={false}

            theme={{
              axis: {
                ticks: {
                  text: {
                    fontSize: isMobile ? 10 : 12
                  }
                }
              },
              legends: {
                text: {
                  fontSize: 12
                }
              }
            }}
          />
        )}
      </div>
    </div>
  )
}

export default ExpenseTrendChart
