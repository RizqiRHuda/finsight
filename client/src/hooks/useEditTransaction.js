import { useState } from "react"
import { updateDataTransaction } from "../services/transactionEdit.service"

export const useEditTransaction = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const editTransaction = async (id, data) => {
        try {
            setLoading(true)
            setError(null)

            const result = await updateDataTransaction(id, data)
            return result
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to update transaction"
            )
            throw err
        } finally {
            setLoading(false)
        }
    }

    return {
        editTransaction,
        loading,
        error,
    }
}
