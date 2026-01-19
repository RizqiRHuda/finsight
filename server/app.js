const express = require('express')
const logger = require('./src/middleware/logger')
const errorHandler = require('./src/middleware/error.middleware')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const app = express()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

app.use(cookieParser())
app.use(express.json())

app.use(logger)

// routes
const authRoute = require('./src/routes/auth.routes')
const userRoute = require('./src/routes/user.routes')
const adminRoute = require('./src/routes/admin.routes')

app.use('/api/auth', authRoute)
app.use('/api/user', userRoute)
app.use('/api/admin', adminRoute)



app.use(errorHandler)

module.exports = app