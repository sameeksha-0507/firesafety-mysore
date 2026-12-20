import { useState } from "react";
import { ClipboardCheck, LoaderCircle, ShieldCheck } from "lucide-react";
import { assessBuilding } from "../services/api";

const initial = { buildingType: "College", floors: "2", occupants: "100", exits: "2", alarms: "yes", plan: "no" };

export default function Assessment() {
  const [form, setForm] = useState(initial);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function change(e) { setForm((old) => ({ ...old, [e.target.name]: e.target.value })); }

  async function submit(e) {
    e.preventDefault(); setLoading(true); setError(""); setResult(null);
    try { setResult(await assessBuilding(form)); }
    catch { setError("Could not reach the assessment API. Use the checklist below as a starting point and arrange a qualified on-site inspection."); }
    finally { setLoading(false); }
  }

  return <div className="container-page max-w-4xl py-10">
    <div className="flex items-center gap-3"><span className="rounded-2xl bg-red-100 p-3 text-brand-700"><ClipboardCheck size={28}/></span><div><p className="text-sm font-bold uppercase tracking-widest text-brand-700">Preparedness check</p><h1 className="text-3xl font-black">Building safety assessment</h1></div></div>
    <p className="mt-3 max-w-2xl text-slate-600">Answer these basic questions to receive educational preparedness suggestions. This is not a compliance certificate or a substitute for a professional inspection.</p>
    <form onSubmit={submit} className="card mt-7 grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-semibold">Building type<select className="field" name="buildingType" value={form.buildingType} onChange={change}><option>College</option><option>Home</option><option>Hotel</option><option>Restaurant</option><option>Office</option><option>Other</option></select></label>
      <label className="text-sm font-semibold">Number of floors<input className="field" name="floors" type="number" min="1" max="100" required value={form.floors} onChange={change}/></label>
      <label className="text-sm font-semibold">Approximate occupants<input className="field" name="occupants" type="number" min="1" max="100000" required value={form.occupants} onChange={change}/></label>
      <label className="text-sm font-semibold">Number of marked exits<input className="field" name="exits" type="number" min="0" max="100" required value={form.exits} onChange={change}/></label>
      <label className="text-sm font-semibold">Smoke / fire alarms present?<select className="field" name="alarms" value={form.alarms} onChange={change}><option value="yes">Yes</option><option value="no">No</option><option value="unsure">Not sure</option></select></label>
      <label className="text-sm font-semibold">Evacuation plan available?<select className="field" name="plan" value={form.plan} onChange={change}><option value="yes">Yes</option><option value="no">No</option><option value="unsure">Not sure</option></select></label>
      <div className="sm:col-span-2"><button className="btn-primary gap-2" disabled={loading}>{loading && <LoaderCircle className="animate-spin" size={17}/>} Generate preparedness suggestions</button></div>
    </form>
    {error && <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">{error}<ul className="mt-2 list-disc pl-5"><li>Keep exits and corridors clear.</li><li>Ensure alarms are maintained by competent personnel.</li><li>Display evacuation routes and identify an assembly point.</li><li>Arrange drills and a qualified fire-safety inspection.</li></ul></div>}
    {result && <section className="card mt-6"><div className="flex items-center gap-2 text-green-700"><ShieldCheck/><h2 className="text-xl font-extrabold">Preparedness suggestions</h2></div><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">{result.recommendations}</p><p className="mt-4 text-xs text-slate-500">Suggestions are educational only. Confirm requirements with local authorities and qualified fire-safety professionals.</p></section>}
  </div>;
}