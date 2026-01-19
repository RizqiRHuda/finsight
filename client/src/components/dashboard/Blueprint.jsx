const Blueprint = ({ label }) => {
  return (
    <div className="h-full min-h-[200px] flex items-center justify-center border border-dashed border-gray-300 rounded-lg">
      <span className="text-sm text-gray-400">
        {label} Placeholder
      </span>
    </div>
  )
}

export default Blueprint
