import { useEffect, useState } from "react"
import { fetchUserPrediction } from "../services/prediction.service"

export const usePrediction = () => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const loadPrediction = async () => {
            try {
                const result = await fetchUserPrediction()
                setData(result)
            } catch (err) {
                setError(err.message || "Failed to fetch prediction")
            } finally {
                setLoading(false)
            }
        }

        loadPrediction()
    }, [])

    return { data, loading, error }
}
