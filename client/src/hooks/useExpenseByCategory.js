import { useEffect, useState } from "react"
import { fetchExpenseByCategory } from "../services/dashboard.service"

export const useExpenseByCategory = (month, year) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (!month || !year) return

        const load = async () => {
            setLoading(true)
            try {
                const result = await fetchExpenseByCategory({ month, year })
                setData(result || [])
            } catch (err) {
                console.error("ExpenseByCategory error:", err)
                setData([])
            } finally {
                setLoading(false)
            }
        }

        load()
    }, [month, year])

    console.log("Expense pie data:", data)
    return { data, loading }
}
