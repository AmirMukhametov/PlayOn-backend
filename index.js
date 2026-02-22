const express = require("express")
require('dotenv').config();
const authRouter = require('./routes/authRouter')
const mongoose = require ("mongoose");
const cookieParser = require("cookie-parser")

const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRouter)
const server = () => {
    app.listen(PORT, async () => {
        try {
            await mongoose.connect(process.env.MONGODB_URL)
            console.log(`Server started on ${PORT}`)
            console.log(`MongoDB connected: ${mongoose.connection.host}`)
        } catch (err) {
            console.log("Error server started", err)
        }
    })
}

server()