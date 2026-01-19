import { useEffect, useState } from "react"
import { fetchBudgets } from "../services/listBudget.service"

export const useBudget = () => {
    const [data, setData] = useState([])
    const [pagination, setPagination] = useState({})
    const [loading, setLoading] = useState(false)

    const [filters, setFilters] = useState({
        page: 1,
        limit: 10,
        search: '',
        startDate: '',
        endDate: ''
    })

    const loadBudgets = async () => {
        setLoading(true)
        try {
            const res = await fetchBudgets(filters)
            setData(res.data)
            setPagination(res.pagination)
        } catch (error) {
            console.error('loadBudgets error:', error.message)
            setData([])
            setPagination({})
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadBudgets()
    }, [filters])

    return {
        data,
        pagination,
        loading,
        setFilters,
        loadBudgets
    }
}