const API = "http://localhost:5000";

export const createSession = async () => {
  const res = await fetch(`${API}/session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  return res.json();
};

export const getSessions = async () => {
  const res = await fetch(`${API}/sessions`);
  return res.json();
};

export const getSessionMessages = async (sessionId) => {
  const res = await fetch(`${API}/session/${sessionId}`);
  return res.json();
};

export const sendMessage = async (sessionId, message) => {
  const res = await fetch(`${API}/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, message }),
  });
  return res.json();
};
