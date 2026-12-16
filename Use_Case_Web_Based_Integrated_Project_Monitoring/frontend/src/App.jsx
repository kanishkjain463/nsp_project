import { useMemo, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from 'recharts'
import { Activity, AlertTriangle, Building2, CircleCheck, MapPinned, BrainCircuit, RefreshCw } from 'lucide-react'

const initialProjects = [
  { id: 1, name: 'National Highway Upgrade', sector: 'Roads', state: 'Rajasthan', budget_crore: 850, planned_progress: 72, actual_progress: 54, days_delayed: 90, cost_overrun_pct: 12.5, latitude: 26.9124, longitude: 75.7873 },
  { id: 2, name: 'Regional Hospital Expansion', sector: 'Healthcare', state: 'Delhi', budget_crore: 220, planned_progress: 60, actual_progress: 57, days_delayed: 15, cost_overrun_pct: 2, latitude: 28.6139, longitude: 77.2090 },
  { id: 3, name: 'Solar Park Development', sector: 'Energy', state: 'Gujarat', budget_crore: 640, planned_progress: 48, actual_progress: 31, days_delayed: 65, cost_overrun_pct: 8, latitude: 23.0225, longitude: 72.5714 },
  { id: 4, name: 'Water Supply Network', sector: 'Water', state: 'Madhya Pradesh', budget_crore: 145, planned_progress: 42, actual_progress: 40, days_delayed: 5, cost_overrun_pct: 0.5, latitude: 23.2599, longitude: 77.4126 }
]
function assess(p) {
  const gap = Math.max(0, p.planned_progress - p.actual_progress)
  const score = Math.min(100, Math.round(Math.min(gap * 1.15, 40) + Math.min(p.days_delayed / 30.4375 * 3, 30) + Math.min(p.cost_overrun_pct * 1.2, 25)))
  const level = score >= 75 ? 'Critical' : score >= 50 ? 'High' : score >= 25 ? 'Medium' : 'Low'
  return { ...p, gap, score, level }
}
const money = n => `₹${n} Cr`
function Stat({ title, value, detail, icon: Icon }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between text-slate-500"><span className="text-sm">{title}</span><Icon size={19}/></div>
    <div className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{value}</div>
    <div className="mt-1 text-xs text-slate-500">{detail}</div>
  </div>
}
function Badge({ level }) {
  const styles = { Low: 'bg-emerald-100 text-emerald-700', Medium: 'bg-amber-100 text-amber-700', High: 'bg-orange-100 text-orange-700', Critical: 'bg-rose-100 text-rose-700' }
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[level]}`}>{level}</span>
}
export default function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [selected, setSelected] = useState(initialProjects[0])
  const assessed = useMemo(() => projects.map(assess), [projects])
  const totalBudget = projects.reduce((sum, p) => sum + p.budget_crore, 0)
  const highRisk = assessed.filter(p => p.score >= 50).length
  const selectedRisk = assess(selected)
  const chartData = assessed.map(p => ({ name: p.name.split(' ').slice(0, 2).join(' '), risk: p.score, planned: p.planned_progress, actual: p.actual_progress }))
  async function askAI() {
    try {
      const response = await fetch('http://localhost:8000/api/risk/score', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project_name: selected.name, planned_progress: selected.planned_progress, actual_progress: selected.actual_progress, days_delayed: selected.days_delayed, cost_overrun_pct: selected.cost_overrun_pct, budget_crore: selected.budget_crore, sector: selected.sector })
      })
      if (!response.ok) throw new Error('AI service returned an error')
      const data = await response.json()
      window.alert(`${data.risk_level} risk · Score ${data.risk_score}/100\\n\\n${data.assistant_message}`)
    } catch {
      window.alert('Could not connect to FastAPI. Start the AI service on http://localhost:8000. The dashboard currently shows a local demo score.')
    }
  }
  function updateProgress(id, value) {
    setProjects(old => old.map(p => p.id === id ? { ...p, actual_progress: Number(value) } : p))
    setSelected(old => old.id === id ? { ...old, actual_progress: Number(value) } : old)
  }
  return <div className="min-h-screen">
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
        <div className="flex items-center gap-3"><div className="rounded-xl bg-blue-700 p-2.5 text-white"><Activity size={23}/></div><div><h1 className="text-lg font-bold text-slate-900">ProjectPulse</h1><p className="text-xs text-slate-500">Integrated project monitoring & early warning</p></div></div>
        <div className="hidden items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-sm font-medium text-blue-800 sm:flex"><span className="h-2 w-2 rounded-full bg-blue-600"/> Monitoring overview</div>
      </div>
    </header>
    <main className="mx-auto max-w-7xl space-y-6 px-5 py-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-sm font-semibold uppercase tracking-widest text-blue-700">Executive dashboard</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Infrastructure project health</h2><p className="mt-2 text-sm text-slate-500">Track progress, budget variance, and emerging delivery risks.</p></div><button onClick={() => window.location.reload()} className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"><RefreshCw size={16}/> Refresh demo</button></div>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat title="Tracked projects" value={projects.length} detail="Across infrastructure sectors" icon={Building2}/>
        <Stat title="High / critical risk" value={highRisk} detail="Projects requiring attention" icon={AlertTriangle}/>
        <Stat title="Total project budget" value={money(totalBudget)} detail="Combined planned budget" icon={Activity}/>
        <Stat title="Projects on watch" value={assessed.filter(p => p.score >= 25).length} detail="Medium risk or above" icon={CircleCheck}/>
      </section>
      <section className="grid gap-5 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-3">
          <div className="mb-4 flex items-center justify-between"><div><h3 className="font-bold text-slate-900">Risk score by project</h3><p className="mt-1 text-xs text-slate-500">Demo heuristic score · 0 to 100</p></div><BrainCircuit className="text-blue-700"/></div>
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 8 }}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name" tick={{ fontSize: 11 }}/><YAxis domain={[0,100]} tick={{ fontSize: 11 }}/><Tooltip/><Bar dataKey="risk" name="Risk score" fill="#2563eb" radius={[7,7,0,0]}/></BarChart></ResponsiveContainer></div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <h3 className="font-bold text-slate-900">Planned vs actual progress</h3><p className="mt-1 text-xs text-slate-500">Physical completion percentage</p>
          <div className="mt-4 h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 8 }}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name" tick={{ fontSize: 10 }}/><YAxis domain={[0,100]} tick={{ fontSize: 11 }}/><Tooltip/><Area type="monotone" dataKey="planned" name="Planned %" stroke="#94a3b8" fill="#cbd5e1" fillOpacity={0.3}/><Area type="monotone" dataKey="actual" name="Actual %" stroke="#0d9488" fill="#5eead4" fillOpacity={0.3}/></AreaChart></ResponsiveContainer></div>
        </div>
      </section>
      <section className="grid gap-5 lg:grid-cols-5">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-3">
          <div className="border-b border-slate-100 p-5"><h3 className="font-bold text-slate-900">Project portfolio</h3><p className="mt-1 text-xs text-slate-500">Select a project to inspect its current risk indicators.</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Project</th><th className="px-4 py-3">Progress</th><th className="px-4 py-3">Risk score</th><th className="px-4 py-3">Status</th></tr></thead><tbody>{assessed.map(p => <tr key={p.id} onClick={() => setSelected(p)} className={`cursor-pointer border-t border-slate-100 hover:bg-blue-50 ${selected.id === p.id ? 'bg-blue-50/70' : ''}`}><td className="px-5 py-4"><div className="font-semibold text-slate-800">{p.name}</div><div className="mt-1 text-xs text-slate-500">{p.sector} · {p.state}</div></td><td className="px-4 py-4"><div className="font-medium">{p.actual_progress}%</div><div className="mt-1 h-1.5 w-20 rounded-full bg-slate-100"><div className="h-1.5 rounded-full bg-teal-600" style={{ width: `${p.actual_progress}%` }}/></div></td><td className="px-4 py-4 font-bold">{p.score}/100</td><td className="px-4 py-4"><Badge level={p.level}/></td></tr>)}</tbody></table></div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="flex items-start justify-between gap-2"><div><h3 className="font-bold text-slate-900">Early-warning analysis</h3><p className="mt-1 text-xs text-slate-500">Selected: {selected.name}</p></div><Badge level={selectedRisk.level}/></div>
          <div className="my-5 flex items-end gap-2"><span className="text-5xl font-bold tracking-tight text-slate-900">{selectedRisk.score}</span><span className="pb-1 text-sm text-slate-500">/ 100 risk score</span></div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${selectedRisk.score}%` }}/></div>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Schedule progress gap</span><b>{selectedRisk.gap.toFixed(1)}%</b></div>
            <div className="flex justify-between"><span className="text-slate-500">Reported delay</span><b>{selected.days_delayed} days</b></div>
            <div className="flex justify-between"><span className="text-slate-500">Cost overrun</span><b>{selected.cost_overrun_pct}%</b></div>
          </div>
          {selectedRisk.score >= 50 && <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"><div className="flex items-center gap-2 font-semibold"><AlertTriangle size={16}/> Early warning raised</div><p className="mt-1 text-xs leading-5">Review schedule recovery, resource constraints, and cost variance with the project manager.</p></div>}
          <button onClick={askAI} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800"><BrainCircuit size={17}/> Ask AI assistant</button>
          <p className="mt-2 text-center text-[11px] text-slate-400">Demo scoring only; not a validated forecast.</p>
        </div>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2"><MapPinned className="text-blue-700"/><div><h3 className="font-bold text-slate-900">Geospatial project map</h3><p className="mt-1 text-xs text-slate-500">Illustrative project coordinates in India. Click a marker for project details.</p></div></div>
        <MapContainer center={[25.5, 77.1]} zoom={5} scrollWheelZoom={false}>
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
          {assessed.map(p => <CircleMarker key={p.id} center={[p.latitude, p.longitude]} radius={8 + p.score / 20} pathOptions={{ color: p.score >= 50 ? '#dc2626' : p.score >= 25 ? '#d97706' : '#059669', fillOpacity: 0.65 }}><Popup><b>{p.name}</b><br/>{p.state}<br/>Risk score: {p.score}/100 ({p.level})</Popup></CircleMarker>)}
        </MapContainer>
      </section>
      <section className="rounded-2xl bg-slate-900 p-5 text-slate-100 sm:p-6">
        <div className="flex items-start gap-3"><BrainCircuit className="mt-1 text-sky-300"/><div><h3 className="font-bold">AI / ML explainability roadmap</h3><p className="mt-2 max-w-4xl text-sm leading-6 text-slate-300">The current starter uses an explicit heuristic for demonstration. The next step is to train an XGBoost classifier using historical project outcomes, evaluate it on a held-out test set, and use SHAP TreeExplainer to show which input features push each prediction higher or lower. Do not label heuristic contributions as SHAP values.</p></div></div>
      </section>
      <footer className="pb-5 text-center text-xs text-slate-400">Use Case on Web-Based Integrated Project-Monitoring Platform · College project starter</footer>
    </main>
  </div>
}
