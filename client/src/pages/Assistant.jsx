import { useState } from "react";
import { Bot, Send, AlertTriangle, LoaderCircle, User } from "lucide-react";
import { askSafetyAI } from "../services/api";

const intro = { role: "assistant", text: "Hello! I can help with fire prevention awareness and preparedness planning. Ask a general safety question. In an actual emergency, evacuate and call 112 from a safe place." };

export default function Assistant() {
  const [messages, setMessages] = useState([intro]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const q = question.trim();
    if (!q || loading) return;
    setMessages((old) => [...old, { role: "user", text: q }]);
    setQuestion(""); setLoading(true); setError("");
    try {
      const result = await askSafetyAI(q);
      setMessages((old) => [...old, { role: "assistant", text: result.answer }]);
    } catch (err) {
      setError("AI service is not connected. Here is general guidance: prioritise evacuation, raise the alarm, keep exits clear, do not use lifts, and contact emergency services from a safe location. Never take risks or attempt firefighting without appropriate training.");
    } finally { setLoading(false); }
  }

  return <div className="container-page max-w-4xl py-10">
    <div className="flex items-center gap-3"><span className="rounded-2xl bg-red-100 p-3 text-brand-700"><Bot size={28}/></span><div><p className="text-sm font-bold uppercase tracking-widest text-brand-700">AI-powered learning</p><h1 className="text-3xl font-black">Fire safety assistant</h1></div></div>
    <div className="mt-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"><AlertTriangle className="shrink-0" size={20}/><p>Educational guidance only. This assistant is not an emergency service and may make mistakes. For an active emergency, evacuate and call <strong>112</strong>.</p></div>
    <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 md:p-6">
      <div className="max-h-[460px] space-y-4 overflow-y-auto">
        {messages.map((message, i) => <div key={i} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
          <span className={`h-fit rounded-xl p-2 ${message.role === "user" ? "bg-slate-100" : "bg-red-50 text-brand-700"}`}>{message.role === "user" ? <User size={18}/> : <Bot size={18}/>}</span>
          <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === "user" ? "bg-brand-700 text-white" : "bg-slate-100 text-slate-800"}`}>{message.text}</p>
        </div>)}
        {loading && <p className="flex items-center gap-2 text-sm text-slate-500"><LoaderCircle className="animate-spin" size={16}/> Preparing an answer…</p>}
      </div>
      {error && <p className="rounded-xl bg-blue-50 p-3 text-sm leading-6 text-blue-900">{error}</p>}
      <form onSubmit={submit} className="flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row">
        <input className="field mt-0 flex-1" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="e.g. How can our college prepare an evacuation plan?" maxLength={1000}/>
        <button className="btn-primary gap-2" disabled={loading || !question.trim()}><Send size={17}/> Ask</button>
      </form>
    </div>
    <div className="mt-4 flex flex-wrap gap-2">{["How can a school prepare for evacuation?","What should staff know about fire alarms?","How can I reduce electrical fire risks?"].map((q) => <button key={q} onClick={() => setQuestion(q)} className="rounded-full border border-slate-300 px-3 py-2 text-xs text-slate-600 hover:bg-white">{q}</button>)}</div>
  </div>;
}