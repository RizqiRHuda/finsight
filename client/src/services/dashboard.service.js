import { getBasePath } from "../utils/role"
import { apiFetch } from "./api"

export const fetchDashboardBudgetStatus = ({ month, year }) => {
    const basePath = getBasePath()
    const query = new URLSearchParams({ month, year }).toString()

    return apiFetch(`${basePath}/dashboard/budget-status?${query}`)
}


export const fetchExpenseByCategory = async ({ month, year }) => {
    const basePath = getBasePath()
    const query = new URLSearchParams({ month, year }).toString()

    const res = await apiFetch(
        `${basePath}/dashboard/expense-by-category?${query}`
    )

    return res.data
}

export const getExpenseTrend = async ({ type, month, year }) => {
    const params = { type, year }

    if (type === "daily" && month) {
        params.month = month
    }

    const query = new URLSearchParams(params).toString()
    const basePath = getBasePath()

    const res = await apiFetch(
        `${basePath}/dashboard/expense-trend?${query}`
    )

    return res.data
}
