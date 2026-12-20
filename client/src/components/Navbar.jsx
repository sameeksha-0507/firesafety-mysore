import { Link, NavLink } from "react-router-dom";
import { Flame, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Home", "/"], ["Learn", "/learn"], ["AI Assistant", "/assistant"],
  ["Assessment", "/assessment"], ["Quiz", "/quiz"], ["Emergency", "/emergency"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
    <div className="container-page flex min-h-16 items-center justify-between gap-4">
      <Link to="/" className="flex items-center gap-2 font-extrabold text-brand-700">
        <span className="rounded-xl bg-red-50 p-2"><Flame size={22}/></span>
        <span>FireSafe <span className="text-slate-800">Mysuru</span></span>
      </Link>
      <nav className="hidden items-center gap-1 lg:flex">
        {links.map(([label, to]) => <NavLink key={to} to={to} end={to === "/"}
          className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? "bg-red-50 text-brand-700" : "text-slate-600 hover:bg-slate-100"}`}>
          {label}
        </NavLink>)}
      </nav>
      <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X/> : <Menu/>}
      </button>
    </div>
    {open && <nav className="container-page grid gap-1 pb-4 lg:hidden">
      {links.map(([label, to]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-red-50">{label}</NavLink>)}
    </nav>}
  </header>;
}