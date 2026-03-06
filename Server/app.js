require('dotenv').config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const connectDB = require('./src/config/mongoose');
const PORT = process.env.PORT || 5000;
const app = express();
const Message = require('./src/models/message.schema');

app.use(cors());
connectDB();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true
  }
});


io.on("connection", (socket) => {

  console.log("User connected:", socket.id);

  socket.on("send_message", async (data) => {
    console.log(data);
    

    const message = await Message.create({
      username: data.username,
      message: data.text
    });
    console.log(message);
    
    io.emit("receive_message", message);

  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });

});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});