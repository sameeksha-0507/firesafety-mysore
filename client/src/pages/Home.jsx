import { BookOpen, Bot, ClipboardCheck, Brain, MapPin, ShieldCheck, ArrowRight, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import SafetyCard from "../components/SafetyCard";
import { useApp } from "../context/AppContext";

export default function Home() {
  const { progress } = useApp();
  const cards = [
    { icon: BookOpen, title: "Learn fire safety", description: "Explore practical lessons on prevention, alarms and safe evacuation.", to: "/learn" },
    { icon: Bot, title: "AI safety assistant", description: "Ask questions and get educational guidance for common fire-safety situations.", to: "/assistant" },
    { icon: ClipboardCheck, title: "Building assessment", description: "Review basic preparedness using a guided checklist.", to: "/assessment" },
    { icon: Brain, title: "Test your knowledge", description: "Take a short quiz and track your learning progress.", to: "/quiz" },
    { icon: MapPin, title: "Emergency information", description: "Find essential emergency contacts and response reminders.", to: "/emergency" }
  ];
  return <div>
    <section className="bg-gradient-to-br from-red-950 via-brand-900 to-red-700 text-white">
      <div className="container-page grid gap-10 py-16 md:grid-cols-[1.3fr_.7fr] md:items-center md:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm"><ShieldCheck size={16}/> Community fire-safety awareness</span>
          <h1 className="mt-6 max-w-2xl text-4xl font-black leading-tight md:text-6xl">A safer Mysuru starts with <span className="text-red-200">prepared people.</span></h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-red-50">Build everyday fire-safety knowledge through interactive lessons, quizzes and AI-supported preparedness guidance.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/learn" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-brand-900 hover:bg-red-50">Start learning <ArrowRight size={18}/></Link>
            <Link to="/emergency" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-3 font-bold text-white hover:bg-white/10"><PhoneCall size={18}/> Emergency info</Link>
          </div>
        </div>
        <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur">
          <div className="text-sm font-semibold uppercase tracking-wider text-red-100">Your learning progress</div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white p-5 text-slate-900"><p className="text-3xl font-black">{progress.completedLessons.length}</p><p className="mt-1 text-sm text-slate-600">Lessons completed</p></div>
            <div className="rounded-2xl bg-white p-5 text-slate-900"><p className="text-3xl font-black">{progress.quizAttempts}</p><p className="mt-1 text-sm text-slate-600">Quiz attempts</p></div>
          </div>
          <p className="mt-4 text-sm leading-6 text-red-50">Small steps in awareness can help people make safer decisions. Progress is saved in this browser.</p>
        </div>
      </div>
    </section>
    <section className="container-page py-14">
      <div className="mb-7"><p className="text-sm font-bold uppercase tracking-widest text-brand-700">Explore the platform</p><h2 className="mt-2 text-3xl font-black text-slate-900">Learn skills that matter</h2><p className="mt-2 text-slate-600">Choose an area to get started.</p></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{cards.map((card) => <SafetyCard key={card.title} {...card}/>)}</div>
    </section>
    <section className="container-page pb-10">
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 md:flex md:items-center md:justify-between">
        <div><h2 className="text-xl font-extrabold text-red-900">If there is a fire emergency</h2><p className="mt-1 text-sm text-red-800">Evacuate immediately if it is unsafe, alert others and call India’s emergency number 112 from a safe place.</p></div>
        <Link to="/emergency" className="mt-4 inline-flex font-bold text-red-900 underline md:mt-0">View emergency guidance</Link>
      </div>
    </section>
  </div>;
}