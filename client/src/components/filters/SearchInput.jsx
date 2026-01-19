const SearchInput = ({ value, onChange }) => {
    return (
        <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search category / note..."
            className="w-64 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
    )
}

export default SearchInput
