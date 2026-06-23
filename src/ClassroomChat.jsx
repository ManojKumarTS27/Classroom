import { useState } from "react";

export default function ClassroomChat() {
  const [messages, setMessages] = useState([
    {
      sender: "Trainer",
      text: "Welcome to the Classroom Chat!"
    }
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    const trimmedMessage = input.trim();

    if (!trimmedMessage) return;

    setMessages([
      ...messages,
      {
        sender: "You",
        text: trimmedMessage
      }
    ]);

    setInput("");
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      <h2 className="chat-title">Classroom Chat</h2>

      <div className="chat-feed">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${
              message.sender === "You"
                ? "your-message"
                : "trainer-message"
            }`}
          >
            <span className="sender">{message.sender}:</span>
            <span>{message.text}</span>
          </div>
        ))}
      </div>

      <div className="input-section">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyPress}
          className="chat-input"
        />

        <button
          onClick={sendMessage}
          className="send-button"
        >
          Send
        </button>
      </div>
    </div>
  );
}