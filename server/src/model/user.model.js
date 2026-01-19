const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [5, 'Password must be at least 5 characters'],
        select: false
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    refreshTokens: {
        type: [String],
        default: [],
        validate: {
            validator: v => v.length <= 15,
            message: 'Too many active sessions'
        }
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
})

/**
 * Hash password before save
 */
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return

    this.password = await bcrypt.hash(this.password, 10)
})


/**
 * Compare password 
 */
userSchema.methods.comparePassword = function (plainPassword) {
    return bcrypt.compare(plainPassword, this.password)
}

/**
 * Hide sensitive fields
 */
userSchema.methods.toJSON = function () {
    const obj = this.toObject()
    delete obj.password
    delete obj.refreshTokens
    delete obj.__v
    return obj
}

module.exports = mongoose.model('User', userSchema)
