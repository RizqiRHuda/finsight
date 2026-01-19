module.exports = (req, res, next) => {
    const { name, username, email, password, role } = req.body

    if (!name || !username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required'
        })
    }

    if (role) {
        return res.status(403).json({
            success: false,
            message: 'Role cannot be set during registration'
        })
    }

    req.body.name = name.trim()
    req.body.username = username.trim()
    req.body.email = email.trim().toLowerCase()


    if (password.length < 6) {
        return res.status(400).json({
            success: false,
            message: 'Password must be at least 5 characters'
        })
    }

    next()
}
