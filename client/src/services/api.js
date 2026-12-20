const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "The service is temporarily unavailable.");
  }
  return response.json();
}

export const getLessons = () => request("/api/lessons");
export const saveQuiz = (score, total) => request("/api/quiz", {
  method: "POST", body: JSON.stringify({ score, total })
});
export const askSafetyAI = (question) => request("/api/ai/ask", {
  method: "POST", body: JSON.stringify({ question })
});
export const assessBuilding = (details) => request("/api/assessment", {
  method: "POST", body: JSON.stringify(details)
});