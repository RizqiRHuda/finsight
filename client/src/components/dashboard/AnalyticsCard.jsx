const AnalyticsCard = ({ title, children }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col h-full">
      <h4 className="text-sm font-semibold text-gray-700 mb-3">
        {title}
      </h4>

      <div className="flex-1">
        {children}
      </div>
    </div>
  )
}

export default AnalyticsCard
