import { useState } from "react"
import { updateDataBudget } from "../services/editBudget.service"

export const useEditBudget = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const editBudget = async (id, data) => {
        try {
            setLoading(true)
            setError(null)

            const result = await updateDataBudget(id, data)
            return result
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to update budget"
            )
            throw err
        } finally {
            setLoading(false)
        }
    }

    return {
        editBudget,
        loading,
        error,
    }
}
