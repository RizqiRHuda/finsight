const Pagination = ({
    page,
    totalPages,
    onChange,
    maxVisible = 5
}) => {
    if (totalPages <= 1) return null

    const getPages = () => {
        const pages = []
        let start = Math.max(1, page - Math.floor(maxVisible / 2))
        let end = start + maxVisible - 1

        if (end > totalPages) {
            end = totalPages
            start = Math.max(1, end - maxVisible + 1)
        }

        for (let i = start; i <= end; i++) {
            pages.push(i)
        }

        return pages
    }

    const pages = getPages()

    const base =
        'px-4 h-9 rounded-md border text-sm font-medium transition-all duration-150'

    const normal =
        'border-gray-300 text-gray-700 hover:border-black hover:text-black hover:bg-gray-100'

    const active =
        'bg-black text-white border-black cursor-default'

    const disabled =
        'border-gray-200 text-gray-300 cursor-not-allowed'

    return (
        <div className="flex items-center justify-center gap-1 mt-6">
            {/* First */}
            <button
                onClick={() => onChange(1)}
                disabled={page === 1}
                className={`${base} ${
                    page === 1 ? disabled : normal
                }`}
            >
                First
            </button>

            {/* Prev */}
            <button
                onClick={() => onChange(page - 1)}
                disabled={page === 1}
                className={`${base} ${
                    page === 1 ? disabled : normal
                }`}
            >
                Prev
            </button>

            {/* Page Numbers */}
            {pages.map((p) => (
                <button
                    key={p}
                    onClick={() => onChange(p)}
                    className={`${base} ${
                        p === page ? active : normal
                    }`}
                >
                    {p}
                </button>
            ))}

            {/* Next */}
            <button
                onClick={() => onChange(page + 1)}
                disabled={page === totalPages}
                className={`${base} ${
                    page === totalPages ? disabled : normal
                }`}
            >
                Next
            </button>

            {/* Last */}
            <button
                onClick={() => onChange(totalPages)}
                disabled={page === totalPages}
                className={`${base} ${
                    page === totalPages ? disabled : normal
                }`}
            >
                Last
            </button>
        </div>
    )
}

export default Pagination
