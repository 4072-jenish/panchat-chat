import { useState, useEffect } from "react";
import { socket } from "./socket";

function App() {

  const [username, setUsername] = useState("");
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {

    socket.emit("send_message", {
      username,
      text
    });
 
    
    setText("");
    console.log(text);
  };

useEffect(() => {

  const handleMessage = (data) => {
    console.log("Message received:", data);
    setMessages((prev) => [...prev, data]);
  };

  socket.on("receive_message", handleMessage);

  return () => {
    socket.off("receive_message", handleMessage);
  };

}, []);
  return (
    <div>

      <h1>Realtime Chat</h1>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <div>

        {messages.map((msg, i) => (
          <p key={i}>
            <b>{msg.username}:</b> {msg.message}
          </p>
        ))}

      </div>

      <input
        value={text}
        placeholder="Message"
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>

    </div>
  );
}

export default App;