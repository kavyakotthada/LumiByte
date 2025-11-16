const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { nanoid } = require("nanoid");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Data Directory
const DATA_DIR = path.join(__dirname, "data");
const SESSIONS_FILE = path.join(DATA_DIR, "sessions.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

// Create data folder & files if missing
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync(SESSIONS_FILE)) fs.writeFileSync(SESSIONS_FILE, "[]");
if (!fs.existsSync(MESSAGES_FILE)) fs.writeFileSync(MESSAGES_FILE, "{}");

// Helper functions
const readJSON = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const writeJSON = (file, data) =>
  fs.writeFileSync(file, JSON.stringify(data, null, 2));


// -------------------------------
// ROUTES
// -------------------------------

// Create a new chat session
app.post("/session", (req, res) => {
  const sessions = readJSON(SESSIONS_FILE);

  const newSession = {
    sessionId: nanoid(),
    createdAt: Date.now(),
  };

  sessions.push(newSession);
  writeJSON(SESSIONS_FILE, sessions);

  res.json(newSession);
});


// Get all sessions
app.get("/sessions", (req, res) => {
  const sessions = readJSON(SESSIONS_FILE);
  res.json(sessions);
});


// Get all messages from one session
app.get("/session/:id", (req, res) => {
  const { id } = req.params;
  const messagesDB = readJSON(MESSAGES_FILE);

  res.json({
    sessionId: id,
    messages: messagesDB[id] || [],
  });
});


// Send a message
app.post("/send", (req, res) => {
  const { sessionId, message } = req.body;

  if (!sessionId || !message) {
    return res.status(400).json({ error: "Missing sessionId or message" });
  }

  const messagesDB = readJSON(MESSAGES_FILE);

  if (!messagesDB[sessionId]) messagesDB[sessionId] = [];

  // Save user message
  messagesDB[sessionId].push({
    role: "user",
    text: message,
    time: Date.now(),
  });

  // Fake AI reply
  const botReply = "Your message was: " + message;

  messagesDB[sessionId].push({
    role: "bot",
    text: botReply,
    time: Date.now(),
  });

  writeJSON(MESSAGES_FILE, messagesDB);

  res.json({ reply: botReply });
});


// Start server
app.listen(PORT, () => {
  console.log("🚀 Server running on http://localhost:" + PORT);
});
