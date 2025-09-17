import express from 'express';
import axios from 'axios';
import http from 'http' ; 
import { Server } from 'socket.io';
import { stat } from 'fs';





const app = express(); //  This is an express server 
const state =  Array(1000).fill(false)



app.use(express.static("./public"))
const httpServer = http.createServer(app) //  Http server(Express Server ko mount kardiya http pe ) 

const io  = new Server()  // This is Socket server 
io.attach(httpServer) // Now your http server is full duplex ? upgrades you http with WebSocket connection / protocal 

io.on("connection",(socket)=> {

  console.log("Socket Connected with id : ",socket.id) 
  socket.on("message",(msg)=>{
io.emit("server-message",msg) //Broadcast to all the connected clients through Sockets 
  })
  socket.on("checkbox-value",(data)=>{
    io.emit("update-checkBox",data)
    state[data.index] = data.value
    io.emit("allCheckBoxState",state)
  })

}
)

const PORT = process.env.PORT ?? 8000;



// const cacheStore = {};

app.get('/', (req, res) => {
  return res.json({ status: 'Success' });
});


httpServer.listen(PORT, () => {
  console.log(`HTTP Server is running at PORT ${PORT}`);
});
