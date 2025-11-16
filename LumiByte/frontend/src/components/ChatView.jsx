export default function ChatView({ messages, input, setInput, onSend }) {
  return (
    <div className="chat-container">

      <div className="messages-box">
        {messages.map((m, index) => (
          <div
            key={index}
            className={`message ${m.role === "user" ? "msg-user" : "msg-bot"}`}
          >
            <b>{m.role}:</b> {m.text}
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          className="chat-input"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button className="send-btn" onClick={onSend}>
          Send
        </button>
      </div>
    </div>
  );
}
