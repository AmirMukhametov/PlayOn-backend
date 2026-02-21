const express = require("express")
require('dotenv').config();
const authRouter = require('./routes/authRouter')

const app = express()
const PORT = process.env.PORT || 3001


app.use("/auth", authRouter)
const server = () => {
    app.listen(PORT, () => {
        try {
            console.log(`Server started on ${PORT}`)
        } catch (err) {
            console.log("Error server started", err)
        }
    })
}

server()