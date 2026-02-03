const transactionService = require('../services/transaction.service')
const mlService = require('../services/ml.service')

exports.getPredictionData = async (req, res, next) => {
    try {
        const userId = req.user.id
        const history = await transactionService.getMonthlyExpenseAggregation(userId)

        if (!history || history.length < 2) {
            return res.status(400).json({
                success: false,
                message: 'Data histori belum cukup untuk prediksi'
            })
        }

        const prediction = await mlService.getExpensePrediction(userId, history)
        console.log("USER ID:", userId)
        console.log("AGGREGATED HISTORY:", history)

        res.status(200).json({
            success: true,
            history,
            prediction
        })
    } catch (err) {
        next(err)
    }
}

