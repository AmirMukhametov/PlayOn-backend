const express = require("express")
require('dotenv').config();

const app = express()
const PORT = process.env.PORT 



const server = () => {
    app.listen(PORT, () => {
        try {
            console.log(`Server started on ${PORT}`)
        } catch {
            console.log("Error server started")
        }
    })
}

server()