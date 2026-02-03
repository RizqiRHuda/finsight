const axios = require('axios')

if (!process.env.ML_BASE_URL) {
    throw new Error('ML_BASE_URL belum diset di environment')
}

const mlClient = axios.create({
    baseURL: process.env.ML_BASE_URL,
    timeout: 10000
})

exports.getExpensePrediction = async (userId, history) => {
    try {
        const { data } = await mlClient.post('/predict', {
            user_id: userId,
            history
        })

        return data
    } catch (error) {
        console.error('[ML SERVICE ERROR]', {
            message: error.message,
            status: error.response?.status,
            data: error.response?.data
        })

        const err = new Error(
            error.code === 'ECONNABORTED'
                ? 'ML service timeout'
                : 'Gagal mendapatkan prediksi dari ML service'
        )

        err.statusCode = 502
        throw err
    }
}

