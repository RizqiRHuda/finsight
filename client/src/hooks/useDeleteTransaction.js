import { useState } from "react"
import { deleteItemTransaction } from "../services/transactionDelete.service"

export const useDeleteTransaction = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const removeTransaction = async (id) => {
        try {
            setLoading(true)
            setError(null)
            await deleteItemTransaction(id)
        } catch (error) {
            setError(error.response?.data?.message || "Failed to delete transaction")
            throw error
        } finally {
            setLoading(false)
        }
    }
    return {
        removeTransaction,
        loading,
        error,
    }
}