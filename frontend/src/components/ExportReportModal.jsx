import { useEffect } from "react";

export default function ExportReportModal({ open, onClose, profile, analysis, onExportCsv, onExportPdf }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const summaryLines = [];
  if (profile) {
    summaryLines.push(`Name: ${profile.name || "(not set)"}`);
    summaryLines.push(`Income: ₹${profile.monthly_income?.toLocaleString() || "0"}`);
    summaryLines.push(`Expenses: ₹${profile.monthly_expenses?.toLocaleString() || "0"}`);
    summaryLines.push(`Savings: ₹${profile.current_savings?.toLocaleString() || "0"}`);
  }
  if (analysis) {
    summaryLines.push(`Health Score: ${analysis.financial_health_score || "--"}`);
    summaryLines.push(`Risk Level: ${analysis.risk_level || "--"}`);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/90 shadow-xl backdrop-blur">
        <header className="flex items-start justify-between gap-4 rounded-t-2xl bg-slate-900/70 px-6 py-4">
          <div>
            <h3 className="text-lg font-semibold">Download full report</h3>
            <p className="mt-1 text-sm text-slate-400">Preview key highlights and export the report as CSV or PDF.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-white/10 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/15"
          >
            Close
          </button>
        </header>

        <div className="px-6 py-5">
          <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
            <h4 className="text-sm font-semibold text-slate-200">Snapshot</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {summaryLines.length ? (
                summaryLines.map((line) => <li key={line}>{line}</li>)
              ) : (
                <li className="text-slate-500">Run analysis to preview report content.</li>
              )}
            </ul>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button
              onClick={onExportCsv}
              disabled={!analysis}
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40 hover:bg-brand-500"
            >
              Export CSV
            </button>
            <button
              onClick={onExportPdf}
              disabled={!analysis}
              className="rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40 hover:bg-white/15"
            >
              Export PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
