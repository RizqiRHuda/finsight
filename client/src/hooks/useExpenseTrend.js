import { useEffect, useState } from "react"
import { getExpenseTrend } from "../services/dashboard.service"

export const useExpenseTrend = ({ type, month, year }) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const fetchTrend = async () => {
            try {
                setLoading(true)
                const raw = await getExpenseTrend({ type, month, year })

                const formatted = [
                    {
                        id: "Expense",
                        data: raw.map(item => ({
                            x: type === "daily"
                                ? `Day ${item._id.day}`
                                : `Month ${item._id.month}`,
                            y: item.total
                        }))
                    }
                ]

                setData(formatted)
            } catch (err) {
                console.error("Expense trend error:", err)
                setData([])
            } finally {
                setLoading(false)
            }
        }

        fetchTrend()
    }, [type, month, year])

    return { data, loading }
}