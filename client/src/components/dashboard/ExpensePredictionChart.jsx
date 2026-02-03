import { ResponsiveLine } from "@nivo/line"
import { usePrediction } from "../../hooks/usePredictionExpense"
import { formatRupiah } from "../../utils/format"

export default function ExpensePredictionChart() {
    const { data, loading, error } = usePrediction()

    if (loading) return <p>Loading chart...</p>
    if (error) return <p className="text-red-500">{error}</p>

    // ============================
    // 1. Data Preparation
    // ============================

    const historyData = data.history.map((item) => ({
        x: item.month,
        y: Number(item.total),
    }))

    const predictionPoint = {
        x: data.prediction.predicted_month,
        y: Math.max(data.prediction.predicted_expense, 0),
    }

    // Actual series
    const actualSeries = {
        id: "Actual",
        data: historyData,
    }

    // Prediction series (dari last history → prediction)
    const predictionSeries = {
        id: "Prediction",
        data: [historyData.at(-1), predictionPoint],
    }

    const chartData = [actualSeries, predictionSeries]

    // ============================
    // 2. Insight Data
    // ============================

    const nextMonth = data.prediction.predicted_month
    const trend = data.prediction.trend
    const confidence = Math.round(data.prediction.confidence * 100)

    // ============================
    // 3. Render Component
    // ============================
console.log("HISTORY:", data.history)
console.log("PRED:", data.prediction)

    return (
        <div className="bg-white rounded-2xl shadow p-6">
            {/* Title */}
            <h2 className="text-xl font-bold mb-4">
                Expense Prediction
            </h2>

            {/* Chart */}
            <div className="h-[320px]">
                <ResponsiveLine
                    data={chartData}
                    useMesh={true}
                    margin={{ top: 30, right: 40, bottom: 60, left: 80 }}
                    xScale={{ type: "point" }}
                    yScale={{
                        type: "linear",
                        min: 0,
                        max: "auto",
                    }}
                    curve="monotoneX"

                    // Axis
                    axisBottom={{
                        tickRotation: -25,
                        legend: "Month",
                        legendOffset: 50,
                    }}
                    axisLeft={{
                        legend: "Expense",
                        legendOffset: -60,
                    }}

                    // Grid
                    enableGridX={false}
                    enableGridY={true}

                    // Line Styling
                    lineWidth={4}

                    // Prediction dashed line
                    lineStyle={(line) =>
                        line.id === "Prediction"
                            ? { strokeDasharray: "8 6" }
                            : {}
                    }

                    // Points
                    pointSize={10}
                    pointBorderWidth={2}

                    pointColor={(point) =>
                        point.serieId === "Prediction" ? "red" : "blue"
                    }

                    // Tooltip Custom
                    tooltip={({ point }) => (
                        <div
                            className="bg-black text-white px-3 py-2 rounded-lg text-sm"
                            style={{ zIndex: 9999 }}
                        >
                            <p className="font-bold">{point.data.x}</p>
                            <p>{formatRupiah(point.data.y)}</p>
                        </div>
                    )}

                    // Legend
                    legends={[
                        {
                            anchor: "top-left",
                            direction: "row",
                            translateY: -20,
                            itemWidth: 100,
                            itemHeight: 20,
                            symbolSize: 12,
                            symbolShape: "circle",
                        },
                    ]}
                />
            </div>

            {/* Insight Cards */}
            <div className="grid grid-cols-3 gap-4 mt-6">
                {/* Next Month */}
                <div className="border rounded-xl p-4 text-center">
                    <p className="text-gray-500 text-sm">Next Month</p>
                    <p className="font-bold text-lg mt-2">{nextMonth}</p>
                </div>

                {/* Trend */}
                <div className="border rounded-xl p-4 text-center">
                    <p className="text-gray-500 text-sm">Trend</p>
                    <p
                        className={`font-bold text-lg mt-2 ${trend === "up"
                            ? "text-green-600"
                            : "text-red-600"
                            }`}
                    >
                        {trend.toUpperCase()}
                    </p>
                </div>

                {/* Confidence */}
                <div className="border rounded-xl p-4 text-center">
                    <p className="text-gray-500 text-sm">Confidence</p>
                    <p className="font-bold text-lg mt-2">
                        {confidence}%
                    </p>
                </div>
            </div>
        </div>
    )
}