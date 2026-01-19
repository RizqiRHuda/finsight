const transactionService = require('../services/transaction.service')
const mlService = require('../services/ml.service')

exports.getPredictionData = async (req, res, next) => {
    try {
        const userId = req.user.id
        const history = await transactionService.getMonthlyExpenseAggregation(userId)
        const prediction = await mlService.getExpensePrediction(history)

        res.status(200).json({
            success: true,
            history,
            prediction
        })
    } catch (err) {
        next(err)
    }
}
