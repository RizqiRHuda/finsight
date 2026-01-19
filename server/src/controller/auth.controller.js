const User = require('../model/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const { generateAccessToken,
    generateRefreshToken
} = require('../utils/token')

exports.register = async (req, res, next) => {
    try {
        const { name, username, email, password } = req.body

        if (!name || !username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            })
        }

        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        })

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Username or email already exists'
            })
        }

        const user = await User.create({
            name, username, email, password
        })

        res.status(201).json({
            success: true,
            message: 'Register success',
            data: user
        })
    } catch (err) {
        next(err)
    }
}

// exports.login = async (req, res, next) => {
//     try {
//         const { username, password } = req.body

//         if (!username || !password) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Username and password are required'
//             })
//         }

//         const user = await User.findOne({ username }).select('+password')
//         if (!user) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'Invalid credentials'
//             })
//         }

//         const isMatch = await bcrypt.compare(password, user.password)
//         if (!isMatch) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'Invalid credentials'
//             })
//         }

//         const payload = {
//             userId: user._id,
//             role: user.role
//         }

//         const accessToken = generateAccessToken(payload)
//         const refreshToken = generateRefreshToken(payload)

//         user.refreshTokens = user.refreshTokens.slice(-2)
//         user.refreshTokens.push(refreshToken)
//         await user.save()

//         await user.save()

//         res.json({
//             success: true,
//             message: 'Login success',
//             user: {
//                 id: user._id,
//                 username: user.username,
//                 role: user.role
//             },
//             accessToken,
//             refreshToken
//         })
//     } catch (error) {
//         next(error)
//     }
// }

exports.login = async (req, res, next) => {
    try {
        const { username, password } = req.body

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username and password are required'
            })
        }

        const user = await User.findOne({ username }).select('+password')
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            })
        }

        const payload = {
            userId: user._id,
            role: user.role
        }

        const accessToken = generateAccessToken(payload)
        const refreshToken = generateRefreshToken(payload)

        user.refreshTokens = user.refreshTokens.slice(-2)
        user.refreshTokens.push(refreshToken)
        await user.save()

        // ✅ SET REFRESH TOKEN KE COOKIE
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: false,        // localhost
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.json({
            success: true,
            message: 'Login success',
            user: {
                id: user._id,
                username: user.username,
                role: user.role
            },
            accessToken
        })
    } catch (error) {
        next(error)
    }
}


exports.refreshToken = async (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: 'Refresh token missing'
            })
        }

        const user = await User.findOne({ refreshTokens: refreshToken })
        if (!user) {
            return res.status(403).json({
                success: false,
                message: 'Invalid refresh token'
            })
        }

        jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET,
            async (err, decoded) => {
                if (err) {
                    user.refreshTokens = user.refreshTokens.filter(
                        token => token !== refreshToken
                    )
                    await user.save()

                    return res.status(403).json({
                        success: false,
                        message: 'Refresh token expired'
                    })
                }

                if (decoded.userId !== user.id) {
                    return res.status(403).json({
                        success: false,
                        message: 'Token mismatch'
                    })
                }

                // ROTATE refresh token
                const newRefreshToken = generateRefreshToken({
                    userId: user.id
                })

                user.refreshTokens = user.refreshTokens.filter(
                    token => token !== refreshToken
                )
                user.refreshTokens.push(newRefreshToken)
                await user.save()

                const newAccessToken = generateAccessToken({
                    userId: user.id,
                    role: user.role
                })

                res.cookie('refreshToken', newRefreshToken, {
                    httpOnly: true,
                    secure: false,
                    sameSite: 'lax',
                    maxAge: 7 * 24 * 60 * 60 * 1000
                })

                return res.status(200).json({
                    success: true,
                    accessToken: newAccessToken
                })
            }
        )
    } catch (err) {
        next(err)
    }
}

exports.me = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id)
            .select('name email role createdAt')

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        res.status(200).json({
            success: true,
            data: user,
        })
    } catch (error) {
        next(error)
    }
}

exports.logout = async (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken

        if (!refreshToken) {
            return res.sendStatus(204)
        }

        const user = await User.findOne({ refreshTokens: refreshToken })

        if (user) {
            user.refreshTokens = user.refreshTokens.filter(
                token => token !== refreshToken
            )
            await user.save()
        }

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
        })

        return res.status(200).json({
            success: true,
            message: 'Logout success'
        })
    } catch (err) {
        next(err)
    }
}


