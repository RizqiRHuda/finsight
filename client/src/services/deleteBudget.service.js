import { apiFetch } from "./api"
import { getBasePath } from "../utils/role"

export const deleteItemBudget = (id) => {
    const basePath = getBasePath()
    return apiFetch(`${basePath}/budget/${id}`, {
        method: "DELETE"
    })
}