import { useState } from "react";
import { Brain, Trophy, RotateCcw } from "lucide-react";
import { useApp } from "../context/AppContext";
import { saveQuiz } from "../services/api";

const questions = [
  { q: "What should you do when a building fire alarm sounds?", options: ["Ignore it until smoke appears", "Begin evacuation using a safe exit", "Use the lift to leave quickly"], answer: 1, why: "Treat alarms seriously and use a safe evacuation route." },
  { q: "What is the emergency response number in India?", options: ["112", "1010", "9999"], answer: 0, why: "112 is India's pan-India emergency number." },
  { q: "What should you do if an exit route is blocked by smoke?", options: ["Run through the smoke", "Use the lift", "Avoid the smoke and seek a safer route or protected location while calling for help"], answer: 2, why: "Do not enter smoke-filled routes or use lifts. Follow emergency procedures and call for help." },
  { q: "When is it safe to re-enter a building after a fire evacuation?", options: ["As soon as flames are not visible", "Only when authorities say it is safe", "After waiting five minutes"], answer: 1, why: "Only authorised responders can confirm when re-entry is safe." },
  { q: "What is a useful part of an evacuation plan?", options: ["A designated outdoor assembly point", "Locking all exits", "Keeping the plan secret"], answer: 0, why: "A known assembly point helps account for people after evacuation." }
];

export default function Quiz() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const { saveScore, progress } = useApp();
  const score = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);

  async function finish() {
    setSubmitted(true); saveScore(Math.round(score / questions.length * 100));
    setSaving(true); try { await saveQuiz(score, questions.length); } catch { /* Local progress still saves. */ } finally { setSaving(false); }
  }
  function reset() { setAnswers({}); setSubmitted(false); }

  return <div className="container-page max-w-3xl py-10">
    <div className="flex items-center gap-3"><span className="rounded-2xl bg-red-100 p-3 text-brand-700"><Brain size={28}/></span><div><p className="text-sm font-bold uppercase tracking-widest text-brand-700">Knowledge check</p><h1 className="text-3xl font-black">Fire safety quiz</h1></div></div>
    <p className="mt-2 text-slate-600">Choose the best answer for each question. Your progress is saved in this browser.</p>
    <div className="mt-5 rounded-xl bg-slate-100 p-3 text-sm text-slate-700">Best score: <strong>{progress.quizScore}%</strong> · Attempts: <strong>{progress.quizAttempts}</strong></div>
    <div className="mt-6 space-y-5">{questions.map((q, i) => <section key={i} className="card">
      <p className="text-xs font-bold uppercase tracking-wider text-brand-700">Question {i + 1} of {questions.length}</p><h2 className="mt-2 font-bold text-slate-900">{q.q}</h2>
      <div className="mt-4 grid gap-2">{q.options.map((option, j) => <label key={j} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm ${answers[i] === j ? "border-brand-600 bg-red-50" : "border-slate-200 hover:bg-slate-50"}`}>
        <input type="radio" name={`q${i}`} disabled={submitted} checked={answers[i] === j} onChange={() => setAnswers((old) => ({ ...old, [i]: j }))}/>{option}
      </label>)}</div>
      {submitted && <p className={`mt-3 text-sm leading-6 ${answers[i] === q.answer ? "text-green-700" : "text-red-700"}`}>{answers[i] === q.answer ? "Correct. " : "Not quite. "}{q.why}</p>}
    </section>)}</div>
    {!submitted ? <button className="btn-primary mt-6" disabled={Object.keys(answers).length !== questions.length} onClick={finish}>Submit answers</button> :
      <div className="card mt-6"><div className="flex items-center gap-3"><Trophy className="text-amber-500" size={30}/><div><h2 className="text-2xl font-black">You scored {score}/{questions.length}</h2><p className="text-sm text-slate-600">{saving ? "Saving result…" : "Your result has been recorded locally."}</p></div></div><button onClick={reset} className="btn-secondary mt-5 gap-2"><RotateCcw size={16}/> Try again</button></div>}
  </div>;
}