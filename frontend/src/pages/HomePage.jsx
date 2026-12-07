import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-800/60 bg-gradient-to-r from-indigo-600/80 via-slate-900/60 to-sky-500/60 p-8 shadow-lg backdrop-blur">
        <h2 className="text-3xl font-bold">AI Financial Advisor</h2>
        <p className="mt-2 max-w-2xl text-slate-100/90">
          Build your personal financial roadmap with AI-powered budgeting, debt strategy, investment guidance, and goal tracking.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/profile"
            className="rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-white/20"
          >
            Create Profile
          </Link>
          <Link
            to="/dashboard"
            className="rounded-lg border border-white/40 bg-white/5 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-white/15"
          >
            View Dashboard
          </Link>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800/50 bg-slate-900/40 p-5 shadow-sm backdrop-blur">
          <h3 className="font-semibold">AI Financial Analysis</h3>
          <p className="mt-2 text-sm text-slate-300">Gemini-based structured advice for budgeting, savings, debt and investments.</p>
        </div>
        <div className="rounded-2xl border border-slate-800/50 bg-slate-900/40 p-5 shadow-sm backdrop-blur">
          <h3 className="font-semibold">Goal-Based Planning</h3>
          <p className="mt-2 text-sm text-slate-300">Track targets like retirement, home purchase, and emergency fund milestones.</p>
        </div>
        <div className="rounded-2xl border border-slate-800/50 bg-slate-900/40 p-5 shadow-sm backdrop-blur">
          <h3 className="font-semibold">Smart Visual Dashboard</h3>
          <p className="mt-2 text-sm text-slate-300">Use interactive charts for income, expenses, savings growth and debt reduction.</p>
        </div>
      </div>
    </section>
  );
}
