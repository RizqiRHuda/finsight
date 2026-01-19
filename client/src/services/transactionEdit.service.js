import { getBasePath } from "../utils/role"
import { apiFetch } from "./api"

export const updateDataTransaction = (id, payload) => {
    const basePath = getBasePath()
    return apiFetch(`${basePath}/transaction/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
    })
}
