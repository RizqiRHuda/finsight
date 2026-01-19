import { getBasePath } from "../utils/role"
import { apiFetch } from "./api"

export const getTransactionShow = (id) => {
    const basePath = getBasePath()
    return apiFetch(`${basePath}/transaction/${id}`)
}
