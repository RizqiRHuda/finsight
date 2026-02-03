const AnalyticsCard = ({ title, children }) => {
  return (
    <div className="relative bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col">

      {/* Header */}
      <div className="px-5 pt-5 pb-3">
        <h4 className="text-sm font-semibold text-gray-700">
          {title}
        </h4>
      </div>

      {/* Content */}
      <div className="px-5 pb-5 flex-1">
        {children}
      </div>
    </div>
  )
}

export default AnalyticsCard
