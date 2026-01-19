const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        })
        console.log('Mongo DB connected')
    } catch (err) {
        console.error('Mongo DB error: ', err.message)
        process.exit(1)
    }
}

module.exports = connectDB