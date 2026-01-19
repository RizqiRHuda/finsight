import { apiFetch } from "./api"
import { getBasePath } from "../utils/role"

export const updateDataBudget = (id, payload) => {
    const basePath = getBasePath()

    return apiFetch(`${basePath}/budget/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
    })
}