import { getBasePath } from "../utils/role"
import { apiFetch } from "./api"

export const deleteItemTransaction = (id) => {
    const basePath = getBasePath()
    return apiFetch(`${basePath}/transaction/${id}`, {
        method: "DELETE"
    })
}