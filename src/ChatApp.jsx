import React, { useState } from "react";

const ChatApp = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // Handle input change
  const handleChange = (e) => {
    setMessage(e.target.value);
  };

  // Handle send message
  const handleSend = () => {
    if (message.trim() === "") return;

    setMessages([...messages, message]);
    setMessage(""); // clear input
  };

  return (
    <div style={styles.container}>
      <h2>Mini Chat App</h2>

      {/* Chat Input */}
      <div style={styles.inputContainer}>
        <input
          type="text"
          value={message}
          onChange={handleChange}
          placeholder="Type a message..."
          style={styles.input}
        />
        <button onClick={handleSend} style={styles.button}>
          Send Message
        </button>
      </div>

      {/* Messages Display */}
      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <p key={index} style={styles.message}>
            {msg}
          </p>
        ))}
      </div>
    </div>
  );
};

// Simple styling
const styles = {
  container: {
    width: "300px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    textAlign: "center",
  },
  inputContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  },
  input: {
    flex: 1,
    padding: "8px",
  },
  button: {
    padding: "8px 10px",
    cursor: "pointer",
  },
  chatBox: {
    borderTop: "1px solid #ccc",
    paddingTop: "10px",
    maxHeight: "200px",
    overflowY: "auto",
    textAlign: "left",
  },
  message: {
    background: "#f1f1f1",
    padding: "5px 10px",
    borderRadius: "5px",
    margin: "5px 0",
  },
};

export default ChatApp;