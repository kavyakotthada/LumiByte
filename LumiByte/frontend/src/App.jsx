import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatView from "./components/ChatView";
import {
  createSession,
  getSessions,
  getSessionMessages,
  sendMessage,
} from "./api";
import "./styles.css";

export default function App() {
  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    const data = await getSessions();
    setSessions(data);
  };

  const handleNewChat = async () => {
    const session = await createSession();
    setActiveSession(session.sessionId);
    setMessages([]);
    loadSessions();
  };

  const openChat = async (id) => {
    setActiveSession(id);
    const data = await getSessionMessages(id);
    setMessages(data.messages || []);
  };

  const handleSend = async () => {
    if (!input.trim() || !activeSession) return;

    const res = await sendMessage(activeSession, input);

    setMessages((prev) => [
      ...prev,
      { role: "user", text: input },
      { role: "bot", text: res.reply },
    ]);

    setInput("");
    loadSessions();
  };

  return (
    <div className="app-container">
      <Sidebar
        sessions={sessions}
        activeSession={activeSession}
        onNewChat={handleNewChat}
        onOpenChat={openChat}
      />

      {activeSession ? (
        <ChatView
          messages={messages}
          input={input}
          setInput={setInput}
          onSend={handleSend}
        />
      ) : (
        <h2 style={{ margin: "auto" }}>Click “New Chat” to start</h2>
      )}
    </div>
  );
}
