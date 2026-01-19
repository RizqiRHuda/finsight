import { apiFetch } from "./api"
import { getBasePath } from "../utils/role"

export const fetchBudgets = (params = {}) => {
    const basePath = getBasePath()
    const query = new URLSearchParams(params).toString()
    return apiFetch(`${basePath}/budget?${query}`)
}