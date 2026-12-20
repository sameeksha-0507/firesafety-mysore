import { useEffect, useState } from "react";
import { BookOpen, CheckCircle2, LoaderCircle } from "lucide-react";
import { getLessons } from "../services/api";
import { useApp } from "../context/AppContext";

const fallbackLessons = [
  { id: "prevention", title: "Preventing fires at home", level: "Beginner", minutes: 5, summary: "Recognise common household hazards, keep exits clear and use electrical appliances responsibly.", points: ["Keep cooking areas attended and clear of combustible clutter.", "Avoid overloading electrical sockets.", "Keep exits and corridors clear.", "Arrange regular checks of alarms and electrical systems."] },
  { id: "alarm", title: "Recognising alarms and smoke", level: "Beginner", minutes: 4, summary: "Understand why early warning and prompt evacuation are important.", points: ["Treat every fire alarm as real until confirmed otherwise.", "Alert people nearby while moving towards a safe exit.", "Do not use lifts during a fire evacuation.", "Stay outside and follow instructions from responders."] },
  { id: "evacuation", title: "Planning a safe evacuation", level: "Intermediate", minutes: 6, summary: "Prepare routes, meeting points and communication plans before an emergency.", points: ["Know at least two ways out where available.", "Identify an outdoor assembly point.", "Help children and people needing assistance when safe to do so.", "Never re-enter a building until authorities say it is safe."] },
  { id: "workplace", title: "Workplace fire awareness", level: "Intermediate", minutes: 5, summary: "Build awareness of exits, alarms, posted procedures and staff responsibilities.", points: ["Know the site evacuation plan and alarm signals.", "Keep emergency exits unlocked and unobstructed during occupancy.", "Ensure staff know how to raise an alarm.", "Arrange training with qualified fire-safety professionals."] }
];

export default function Learn() {
  const [lessons, setLessons] = useState(fallbackLessons);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const { progress, completeLesson } = useApp();

  useEffect(() => {
    let active = true;
    getLessons().then((data) => { if (active && Array.isArray(data.lessons)) setLessons(data.lessons); })
      .catch(() => { if (active) setError("Showing built-in lessons because the API is not connected yet."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return <div className="container-page py-10">
    <p className="text-sm font-bold uppercase tracking-widest text-brand-700">Learning centre</p>
    <h1 className="mt-2 text-3xl font-black">Fire safety lessons</h1>
    <p className="mt-2 max-w-2xl text-slate-600">Short educational modules to help you understand prevention and preparedness.</p>
    {loading && <p className="mt-5 flex items-center gap-2 text-sm text-slate-500"><LoaderCircle className="animate-spin" size={16}/> Checking for updated lessons…</p>}
    {error && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{error}</p>}
    <div className="mt-7 grid gap-5 md:grid-cols-2">
      {lessons.map((lesson) => <article key={lesson.id} className="card">
        <div className="flex items-start justify-between gap-3"><span className="rounded-xl bg-red-50 p-3 text-brand-700"><BookOpen/></span>{progress.completedLessons.includes(lesson.id) && <span className="flex items-center gap-1 text-xs font-bold text-green-700"><CheckCircle2 size={15}/> Completed</span>}</div>
        <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-500">{lesson.level} · {lesson.minutes} min</p>
        <h2 className="mt-1 text-xl font-extrabold">{lesson.title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{lesson.summary}</p>
        <button onClick={() => setSelected(selected === lesson.id ? null : lesson.id)} className="btn-secondary mt-4">{selected === lesson.id ? "Close lesson" : "Read lesson"}</button>
        {selected === lesson.id && <div className="mt-5 border-t border-slate-100 pt-4">
          <ul className="space-y-3">{lesson.points.map((point, i) => <li key={i} className="flex gap-2 text-sm leading-6 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-green-600" size={16}/>{point}</li>)}</ul>
          <button onClick={() => completeLesson(lesson.id)} disabled={progress.completedLessons.includes(lesson.id)} className="btn-primary mt-5">{progress.completedLessons.includes(lesson.id) ? "Lesson completed" : "Mark as completed"}</button>
        </div>}
      </article>)}
    </div>
  </div>;
}