const MonthYearPicker = ({ month, year, onMonthChange, onYearChange, showMonth = true }) => {
  return (
    <div className="flex gap-3">
      {showMonth && (
      <select
        value={month}
        onChange={(e) => onMonthChange(Number(e.target.value))}
        className="border rounded px-3 py-2 text-sm"
      >
        {[...Array(12)].map((_, i) => (
          <option key={i + 1} value={i + 1}>
            Bulan {i + 1}
          </option>
        ))}
      </select>
      )}
      <select
        value={year}
        onChange={(e) => onYearChange(Number(e.target.value))}
        className="border rounded px-3 py-2 text-sm"
      >
        {[2025, 2026, 2027, 2028, 2029, 2030].map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  )
}

export default MonthYearPicker
