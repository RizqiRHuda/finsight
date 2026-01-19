import { getBasePath } from '../utils/role'
import { apiFetch } from './api'

/**
 * Create new transaction
 * @param {Object} payload
 * @param {'income' | 'expense'} payload.type
 * @param {string} payload.category
 * @param {number} payload.amount
 * @param {string} payload.date
 * @param {string} [payload.note]
 */
export const transactionCreate = (payload) => {
    const basePath = getBasePath()

    return apiFetch(`${basePath}/transaction`, {
        method: 'POST',
        body: JSON.stringify(payload),
    })
}
