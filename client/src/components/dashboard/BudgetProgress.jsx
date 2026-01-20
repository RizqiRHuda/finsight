const BudgetProgress = ({ percentage = 0 }) => {
  const getStatus = () => {
    if (percentage < 70) {
      return {
        label: "Safe",
        bar: "bg-emerald-500",
        text: "text-emerald-600"
      }
    }

    if (percentage < 90) {
      return {
        label: "Warning",
        bar: "bg-amber-500",
        text: "text-amber-600"
      }
    }

    return {
      label: "Over Budget",
      bar: "bg-red-500",
      text: "text-red-600"
    }
  }

  const status = getStatus()

  return (
    <div className="w-full space-y-1">
      {/* Header */}
      <div className="flex justify-between text-xs font-medium">
        <span className={`uppercase tracking-wide ${status.text}`}>
          {status.label}
        </span>
        <span className="text-gray-600">
          {percentage}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${status.bar} transition-all duration-700 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default BudgetProgress
