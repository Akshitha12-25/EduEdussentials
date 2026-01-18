import React, { useState } from "react";
import "./Message.css";

const Message = () => {
  const [messages, setMessages] = useState([
    { sender: "user", text: "Hello! Is this book still available?" },
    { sender: "seller", text: "Yes, it is! Would you like to buy it?" },
  ]);

  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (newMessage.trim() === "") return;

    setMessages([...messages, { sender: "user", text: newMessage }]);
    setNewMessage("");
    
    // Simulate seller reply after 1 sec
    setTimeout(() => {
      setMessages((prevMessages) => [
        ...prevMessages,
        { sender: "seller", text: "Okay! Let me know if you need more details." }
      ]);
    }, 1000);
  };

  return (
    <div className="message-container">
      <h2>Chat with Seller</h2>
      <div className="chat-box">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="message-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default Message;
