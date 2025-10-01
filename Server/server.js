const express = require('express')
require('dotenv').config()
const http = require('http')
const {Server} = require('socket.io')

const app = express()
const server = http.createServer(app)
const io = new Server(server)

const PORT = process.env.PORT  || 4000

app.get('/',(req,res) => {
    res.send('Hello Amit')
})
server.listen(PORT,() => {
    console.log(`server running http://localhost:${PORT}`);
    
})




