import { AlertTriangle, Phone, MapPin, DoorOpen, Users, ShieldAlert } from "lucide-react";

const steps = [
  { icon: AlertTriangle, title: "Raise the alarm", text: "Activate the building alarm if it is safe and alert people nearby." },
  { icon: DoorOpen, title: "Evacuate promptly", text: "Use the nearest safe exit or an alternative route. Do not use lifts." },
  { icon: Users, title: "Go to the assembly point", text: "Move away from the building and help others only when it is safe." },
  { icon: Phone, title: "Call for emergency help", text: "Call 112 from a safe location and provide clear information." }
];

export default function Emergency() {
  return <div className="container-page py-10">
    <div className="rounded-3xl bg-red-950 p-7 text-white md:p-10">
      <p className="text-sm font-bold uppercase tracking-widest text-red-200">Emergency information</p>
      <h1 className="mt-2 text-4xl font-black">Your safety comes first.</h1>
      <p className="mt-3 max-w-2xl leading-7 text-red-100">If there is an active fire, leave the danger area immediately if safe to do so. Do not stay behind to use this website.</p>
      <div className="mt-6 inline-flex items-center gap-4 rounded-2xl bg-white px-5 py-4 text-slate-900"><Phone className="text-brand-700" size={28}/><div><p className="text-xs font-bold uppercase tracking-wide text-slate-500">India emergency number</p><p className="text-3xl font-black">112</p></div></div>
    </div>
    <h2 className="mt-10 text-2xl font-black">What to remember</h2>
    <div className="mt-5 grid gap-4 md:grid-cols-2">{steps.map(({icon: Icon, title, text}) => <div className="card flex gap-4" key={title}><span className="h-fit rounded-xl bg-red-50 p-3 text-brand-700"><Icon/></span><div><h3 className="font-extrabold">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{text}</p></div></div>)}</div>
    <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5"><div className="flex gap-3"><ShieldAlert className="shrink-0 text-amber-800"/><div><h3 className="font-extrabold text-amber-950">Important safety note</h3><p className="mt-1 text-sm leading-6 text-amber-900">Do not attempt to fight a fire unless you are trained, the fire is very small, you have the correct equipment and a clear escape route. If in doubt, evacuate. Never re-enter until authorities confirm it is safe.</p></div></div></div>
    <div className="mt-7 card"><div className="flex gap-3"><MapPin className="shrink-0 text-brand-700"/><div><h3 className="font-extrabold">Finding a nearby fire station</h3><p className="mt-1 text-sm leading-6 text-slate-600">For an active emergency, call 112 and follow the operator's instructions. For non-emergency planning, verify the nearest fire station and its contact details through official Karnataka Fire and Emergency Services sources. This prototype does not display unverified station locations.</p></div></div></div>
  </div>;
}