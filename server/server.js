require('dotenv').config()
const { connect } = require('mongoose')
const app = require('./app')
const connectDB = require('./src/config/database')

connectDB()
app.listen(process.env.PORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`)
})