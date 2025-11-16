import React from "react";

const Sidebar = ({ sessions, onNewChat, onSelectSession }) => {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.title}>Chat Sessions</h2>

      <button style={styles.newChatBtn} onClick={onNewChat}>
        + New Chat
      </button>

      <div style={styles.sessionList}>
        {sessions.length === 0 ? (
          <p style={styles.emptyText}>No sessions yet</p>
        ) : (
          sessions.map((session) => (
            <div
              key={session.id}
              style={styles.sessionItem}
              onClick={() => onSelectSession(session.id)}
            >
              💬 {session.title || "Untitled Chat"}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "250px",
    background: "#1f1f1f",
    color: "white",
    padding: "15px",
    height: "100vh",
    borderRight: "1px solid #333",
  },

  title: {
    fontSize: "20px",
    marginBottom: "10px",
  },

  newChatBtn: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    background: "#4f46e5",
    border: "none",
    color: "white",
    fontSize: "16px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  sessionList: {
    overflowY: "auto",
    height: "calc(100% - 120px)",
    paddingRight: "5px",
  },

  sessionItem: {
    background: "#2b2b2b",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "10px",
  },

  emptyText: {
    fontSize: "14px",
    color: "#888",
  },
};

export default Sidebar;
