import { getBasePath } from "../utils/role"
import { apiFetch } from "./api"

export const fetchStatusTransaction = ({ month, year }) => {
    const basePath = getBasePath()
    const query = new URLSearchParams({ month, year }).toString()

    return apiFetch(`${basePath}/transaction?${query}`)
}

