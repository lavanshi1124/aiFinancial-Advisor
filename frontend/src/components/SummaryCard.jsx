export default function SummaryCard({ label, value, hint }) {
  return (
    <div className="rounded-2xl border border-slate-800/70 bg-slate-900/40 p-5 shadow-sm backdrop-blur-sm transition hover:shadow-md hover:bg-slate-900/60">
      <p className="text-xs uppercase tracking-wider text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-white">{value}</p>
      {hint ? <p className="mt-1 text-sm text-slate-300">{hint}</p> : null}
    </div>
  );
}
