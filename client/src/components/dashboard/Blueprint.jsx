const Blueprint = ({ label, children }) => {
  return (
    <div className="relative w-full min-h-[260px] rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4">
      
      {/* Label */}
      {label && (
        <div className="absolute top-3 left-3 text-xs text-gray-400">
          {label}
        </div>
      )}

      {/* Content */}
      <div className="w-full h-full">
        {children}
      </div>
    </div>
  )
}

export default Blueprint
