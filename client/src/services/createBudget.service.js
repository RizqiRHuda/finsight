import { apiFetch } from "./api"
import { getBasePath } from "../utils/role"

export const createBudget = (payload) => {
    const basePath = getBasePath()
    return apiFetch(`${basePath}/budget/`, {
        method: 'POST',
        body: JSON.stringify(payload)
    })
}
