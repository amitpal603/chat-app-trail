const { log } = require('console')
const { Socket } = require('dgram')
const express = require('express')
require('dotenv').config()
const http = require('http')
const {Server} = require('socket.io')

const app = express()
const server = http.createServer(app)
const io = new Server(server,{
    cors:{
        origin: 'http://localhost:5173',
        methods: ['GET','POST'],
        credentials:true,
    }
})

const PORT = process.env.PORT  || 4000

app.get('/',(req,res) => {
    res.send('Hello Amit')
})

io.on("connection",(socket) => {
    console.log(`user connected and user id ${socket.id}`);
    socket.on('message',(msg) => {
        console.log(msg);
        io.emit('reply',{replyMsg: msg})
    })
    socket.on("disconnect",() => {
        console.log("User disConnect",socket.id); 
        
    })
})
server.listen(PORT,() => {
    console.log(`server running http://localhost:${PORT}`);
    
})




