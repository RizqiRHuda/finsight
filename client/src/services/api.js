const API_URL = 'http://localhost:5000/api'

let isRefreshing = false
let refreshPromise = null

const refreshToken = async () => {
    if (!isRefreshing) {
        isRefreshing = true

        refreshPromise = fetch(`${API_URL}/auth/refresh`, {
            method: 'POST',
            credentials: 'include'
        })
            .then(async (res) => {
                if (!res.ok) {
                    throw new Error('Refresh token failed')
                }
                const data = await res.json()
                localStorage.setItem('accessToken', data.accessToken)
                return data.accessToken
            })
            .finally(() => {
                isRefreshing = false
            })
    }

    return refreshPromise
}
export const apiFetch = async (endpoint, options = {}, retry = true) => {
    const token = localStorage.getItem('accessToken')

    const res = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...(options.headers || {})
        },
        credentials: 'include'
    })

    const isJson = res.headers
        .get('content-type')
        ?.includes('application/json')

    const data = isJson ? await res.json() : null

    // 🔁 ACCESS TOKEN EXPIRED
    if ((res.status === 401 || res.status === 403) && retry) {
        try {
            const newToken = await refreshToken()

            // 🔁 RETRY DENGAN TOKEN BARU (BERSIH)
            return apiFetch(
                endpoint,
                {
                    ...options,
                    headers: {
                        ...(options.headers || {}),
                        Authorization: `Bearer ${newToken}`
                    }
                },
                false
            )
        } catch (err) {
            localStorage.removeItem('accessToken')
            throw err
        }
    }

    if (!res.ok) {
        console.error('API ERROR:', {
            endpoint,
            status: res.status,
            data
        })
        throw new Error(data?.message || 'Request failed')
    }

    return data
}
