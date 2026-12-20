import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));

const lessons = [
  { id: "prevention", title: "Preventing fires at home", level: "Beginner", minutes: 5, summary: "Recognise common household hazards, keep exits clear and use electrical appliances responsibly.", points: ["Keep cooking areas attended and clear of combustible clutter.", "Avoid overloading electrical sockets.", "Keep exits and corridors clear.", "Arrange regular checks of alarms and electrical systems."] },
  { id: "alarm", title: "Recognising alarms and smoke", level: "Beginner", minutes: 4, summary: "Understand why early warning and prompt evacuation are important.", points: ["Treat every fire alarm as real until confirmed otherwise.", "Alert people nearby while moving towards a safe exit.", "Do not use lifts during a fire evacuation.", "Stay outside and follow instructions from responders."] },
  { id: "evacuation", title: "Planning a safe evacuation", level: "Intermediate", minutes: 6, summary: "Prepare routes, meeting points and communication plans before an emergency.", points: ["Know at least two ways out where available.", "Identify an outdoor assembly point.", "Help children and people needing assistance when safe to do so.", "Never re-enter a building until authorities say it is safe."] },
  { id: "workplace", title: "Workplace fire awareness", level: "Intermediate", minutes: 5, summary: "Build awareness of exits, alarms, posted procedures and staff responsibilities.", points: ["Know the site evacuation plan and alarm signals.", "Keep emergency exits unobstructed.", "Ensure staff know how to raise an alarm.", "Arrange training with qualified fire-safety professionals."] }
];
const quizResults = [];
const assessments = [];

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "FireSafe Mysuru API" }));
app.get("/api/lessons", (_req, res) => res.json({ lessons }));
app.post("/api/quiz", (req, res) => {
  const { score, total } = req.body || {};
  if (!Number.isInteger(score) || !Number.isInteger(total) || total < 1 || score < 0 || score > total) {
    return res.status(400).json({ error: "Please provide a valid quiz score." });
  }
  const result = { id: Date.now(), score, total, percentage: Math.round(score / total * 100), createdAt: new Date().toISOString() };
  quizResults.push(result);
  res.status(201).json({ result });
});
app.get("/api/progress", (_req, res) => res.json({ quizAttempts: quizResults.length, latestQuiz: quizResults.at(-1) || null }));

app.post("/api/assessment", async (req, res) => {
  const { buildingType, floors, occupants, exits, alarms, plan } = req.body || {};
  if (!buildingType || !Number.isFinite(Number(floors)) || !Number.isFinite(Number(occupants)) || !Number.isFinite(Number(exits))) {
    return res.status(400).json({ error: "Please complete all required assessment fields." });
  }
  const details = { buildingType, floors: Number(floors), occupants: Number(occupants), exits: Number(exits), alarms, plan };
  const recommendations = await generateGuidance(
    `Give concise educational fire-preparedness recommendations for this self-reported building profile: ${JSON.stringify(details)}. Do not assign a compliance score or claim the building is safe/unsafe. Highlight that a qualified on-site inspection and local regulations are necessary. Prioritise evacuation readiness, unobstructed exits, maintained alarms, staff training and drills.`
  );
  const record = { id: Date.now(), details, recommendations, createdAt: new Date().toISOString() };
  assessments.push(record);
  res.status(201).json({ recommendations, assessmentId: record.id });
});

async function generateGuidance(prompt) {
  if (!process.env.GEMINI_API_KEY) {
    return "AI is not configured yet. General preparedness reminders: keep all exits and corridors clear; ensure alarms are installed and maintained by competent personnel; display evacuation routes; identify an outdoor assembly point; train staff and occupants; practise drills; and arrange a qualified on-site inspection. Follow local fire-safety requirements. This is educational guidance, not an inspection or emergency advice.";
  }
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const systemPrompt = `You are an educational fire-safety awareness assistant for a public learning app in India. Be concise and cautious. For active emergencies, tell users to evacuate if safe, raise the alarm, call 112 from a safe location, and follow responders. Never advise untrained people to fight fires, enter smoke, use lifts, or re-enter a building. Do not present your output as professional inspection or legal compliance advice. User question: ${prompt}`;
  const result = await model.generateContent(systemPrompt);
  return result.response.text();
}

app.post("/api/ai/ask", async (req, res) => {
  const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
  if (!question || question.length > 1000) return res.status(400).json({ error: "Enter a question up to 1000 characters." });
  try {
    const answer = await generateGuidance(question);
    res.json({ answer });
  } catch (error) {
    console.error("AI request failed:", error.message);
    res.status(503).json({ error: "The AI service is temporarily unavailable. Please use the learning modules." });
  }
});

app.use((_req, res) => res.status(404).json({ error: "API route not found." }));
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`FireSafe API running on port ${port}`));