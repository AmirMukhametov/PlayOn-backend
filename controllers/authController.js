const User = require('../models/user.model')
const bcrypt = require('bcryptjs')
const generateToken = require('../lib/utils')

class authController {
    async signup(req, res) {
        try {
            const {username, email, password} = req.body
            const user = await User.findOne({email})
            if(user) {
                return res.status(400).json({message: 'Пользователь с таким email уже существует'})
            }
            const salt = await bcrypt.genSalt(7)
            const hashPassword = await bcrypt.hash(password, salt)
            const newUser = new User({username, email, password: hashPassword})
            await newUser.save()
            generateToken(newUser._id, res)
            return res.status(201).json({message: 'Пользователь успешно зарегистрирован'})
        } catch(err) {
            console.log('Error in signup controller', err)
            res.status(500).json({message: "Registration error"})
        }
    }
}

module.exports = new authController()