import SearchInput from "./SearchInput"
import DateRangeFilter from "./DateRangeFilter"

const FilterBar = ({ filters, setFilters }) => {
    const setDate = (key, value) => {
        setFilters(prev => ({
            ...prev,
            page: 1,
            [key]: value
        }))
    }

    const setToday = () => {
        const today = new Date().toISOString().split('T')[0]
        setFilters(prev => ({
            ...prev,
            page: 1,
            startDate: today,
            endDate: today
        }))
    }

    const resetFilters = () => {
        setFilters({
            page: 1,
            limit: 10,
            search: '',
            startDate: '',
            endDate: ''
        })
    }

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <SearchInput
                value={filters.search}
                onChange={(v) =>
                    setFilters(prev => ({ ...prev, search: v, page: 1 }))
                }
            />

            <DateRangeFilter
                startDate={filters.startDate}
                endDate={filters.endDate}
                onChange={setDate}
                onToday={setToday}
                onReset={resetFilters}
            />
        </div>
    )
}

export default FilterBar