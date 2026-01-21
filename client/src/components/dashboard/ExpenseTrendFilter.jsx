const ExpenseTrendFilter = ({ type, onTypeChange }) => {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => onTypeChange("daily")}
        className={`px-3 py-1 rounded text-sm ${
          type === "daily"
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-700"
        }`}
      >
        Daily
      </button>

      <button
        onClick={() => onTypeChange("monthly")}
        className={`px-3 py-1 rounded text-sm ${
          type === "monthly"
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-700"
        }`}
      >
        Monthly
      </button>
    </div>
  )
}

export default ExpenseTrendFilter
