import React, { useEffect, useMemo, useState } from 'react'
import {io} from 'socket.io-client'

function App() {
  const [msg,setMsg] = useState('')
  const [msgStack,setMsgStack] = useState([])
  const socket = io('http://localhost:3000')

  const sendMessage = () => {
    socket.emit("message",msg)
    setMsg("")
  }
  useEffect(() => {
    socket.on('connect',() => {
      console.log("connected");
    })
    socket.on('reply',(msg) => {
      setMsgStack([...msgStack,msg])
      
    })
    return () => {
      socket.disconnect();
    }
  },[sendMessage,msgStack])
  return (
   <div className='flex justify-center items-center h-screen flex-col gap-10'>
    <h1 className='text-2xl font-bold'>Chat Application</h1>
      <div className='h-90 w-150 bg-gray-300 rounded-sm justify-around'>
      <div className='h-[85%] ml-9 mt-1 '>
       {msgStack.map((msg,index) => (
        <p key={index}> {msg.replyMsg}</p>
       ))}
      </div>
      <div className='flex gap-9 ml-5 mt'>
        <input className='border-2 pl-3 h-10 w-60 outline-none focus:ring-2 focus:border-2 focus:border-purple-500 rounded-md' onChange={(e) => setMsg(e.target.value)}  type="text" placeholder='Type You Message' />
        <button className='rounded-md font-bold h-10 w-20 bg-green-500 hover:cursor-pointer text-white' onClick={sendMessage}>Send</button>
      </div>
      </div>
   </div>
  )
}

export default App
