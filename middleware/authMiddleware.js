const jwt = require('jsonwebtoken')
const User = require('../models/user.model')

const protectRoute = async(req, res, next) => {
    const token = req.cookies.jwt

    if(!token) return res.status(401).json({ message: 'Не авторизован' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if(!decoded) return res.status(401).json({ message: 'Не авторизован'})

        const user = await User.findById(decoded.userId).select("-password")
        if(!user) return res.status(401).json({ message: 'Пользователь не найден'})

        req.user = user
        next()

    } catch(err) {
        console.log("Ошибка в protectRoute middleware: ", err.message)
        return res.status(500).json({ message: "Недействительный токен" })
    }
}

module.exports = protectRoute;