import { useEffect, useState } from "react"
import { fetchTransactions } from "../services/listTransaction.service"

export const useTransactions = () => {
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

    const loadTransactions = async () => {
        setLoading(true)
        try {
            const res = await fetchTransactions(filters)
            setData(res.data)
            setPagination(res.pagination)
        } catch (err) {
            console.error('loadTransactions error:', err.message)
            setData([])
            setPagination({})
        } finally {
            setLoading(false)
        }
    }


    useEffect(() => {
        loadTransactions()
    }, [filters])

    return {
        data,
        pagination,
        loading,
        filters,
        setFilters,
        loadTransactions
    }
}