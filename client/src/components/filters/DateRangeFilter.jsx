const DateRangeFilter = ({
    startDate,
    endDate,
    onChange,
    onToday,
    onReset
}) => {
    const inputBase =
        'h-9 rounded-md border border-gray-300 px-3 text-sm text-gray-700 ' +
        'focus:outline-none focus:border-black focus:ring-1 focus:ring-black'

    const btnBase =
        'h-9 px-4 rounded-md text-sm font-medium transition-all'

    const btnPrimary =
        'bg-black text-white hover:bg-gray-900'

    const btnOutline =
        'border border-gray-300 text-gray-700 hover:border-black hover:text-black hover:bg-gray-100'

    return (
        <div className="flex flex-wrap items-center gap-2">
            {/* Start Date */}
            <input
                type="date"
                value={startDate}
                onChange={(e) => onChange('startDate', e.target.value)}
                className={inputBase}
            />

            <span className="text-gray-400 select-none">–</span>

            {/* End Date */}
            <input
                type="date"
                value={endDate}
                onChange={(e) => onChange('endDate', e.target.value)}
                className={inputBase}
            />

            {/* Today */}
            <button
                type="button"
                onClick={onToday}
                className={`${btnBase} ${btnPrimary}`}
            >
                Today
            </button>

            {/* Reset */}
            <button
                type="button"
                onClick={onReset}
                className={`${btnBase} ${btnOutline}`}
            >
                Reset
            </button>
        </div>
    )
}

export default DateRangeFilter
