import { getBasePath } from "../utils/role"
import { apiFetch } from "./api"

export const fetchUserPrediction = (params = {}) => {
    const basePath = getBasePath()
    return apiFetch(`${basePath}/prediction`)
}