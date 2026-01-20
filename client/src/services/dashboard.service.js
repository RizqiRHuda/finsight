import { getBasePath } from "../utils/role"
import { apiFetch } from "./api"

export const fetchDashboardBudgetStatus = ({ month, year }) => {
    const basePath = getBasePath()
    const query = new URLSearchParams({ month, year }).toString()

    return apiFetch(`${basePath}/budget-status?${query}`)
}
