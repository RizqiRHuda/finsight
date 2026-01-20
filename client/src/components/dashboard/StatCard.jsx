const StatCard = ({ title, value, desc }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition">
      <p className="text-xs uppercase tracking-wide text-gray-400">
        {title}
      </p>

      <h3 className="mt-2 text-2xl font-semibold text-gray-900">
        {value}
      </h3>

      {desc && (
        <div className="mt-1">
          {typeof desc === "string" ? (
            <p className="text-xs text-gray-500">{desc}</p>
          ) : (
            desc
          )}
        </div>
      )}
    </div>
  )
}

export default StatCard
