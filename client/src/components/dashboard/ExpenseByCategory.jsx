import { ResponsivePie } from "@nivo/pie"
import { useExpenseByCategory } from "../../hooks/useExpenseByCategory"

const ExpenseByCategory = ({ month, year }) => {
  const { data, loading } = useExpenseByCategory(month, year)

  if (loading) return <p className="text-sm text-gray-400">Loading...</p>
  if (!data.length) return <p className="text-sm text-gray-400">No expense data</p>

  return (
    <div className="w-full h-[240px]">
      <ResponsivePie
        data={data}
        margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        innerRadius={0.6}
        padAngle={1.2}
        cornerRadius={6}
        activeOuterRadiusOffset={10}
        colors={{ scheme: "set3" }}
        enableArcLabels={false}
        arcLinkLabelsSkipAngle={10}
        borderWidth={1}
        borderColor={{ from: "color", modifiers: [["darker", 0.3]] }}
      />
    </div>
  )
}

export default ExpenseByCategory
