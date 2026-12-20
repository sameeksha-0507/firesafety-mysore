import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function SafetyCard({ icon: Icon, title, description, to, tag = "Explore" }) {
  return <Link to={to} className="card group block transition hover:-translate-y-1 hover:shadow-md">
    <div className="mb-4 flex items-center justify-between">
      <span className="rounded-xl bg-red-50 p-3 text-brand-700"><Icon size={24}/></span>
      <ArrowUpRight className="text-slate-400 transition group-hover:text-brand-700"/>
    </div>
    <h3 className="text-lg font-bold text-slate-900">{title}</h3>
    <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{description}</p>
    <span className="mt-4 inline-block text-sm font-bold text-brand-700">{tag} →</span>
  </Link>;
}