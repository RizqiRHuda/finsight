const AnalyticsCard = ({ title, children }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm flex flex-col">
      <h4 className="text-sm font-semibold text-gray-800 mb-4">
        {title}
      </h4>
      <div className="flex-1">
        {children}
      </div>
    </div>
  )
}

export default AnalyticsCard
