import { NavLink, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import GoalPlanningPage from "./pages/GoalPlanningPage";
import AIAdvicePage from "./pages/AIAdvicePage";
import ProfilePage from "./pages/ProfilePage";
import { useFinancialContext } from "./state/FinancialContext";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Financial Dashboard" },
  { to: "/goals", label: "Goal Planning" },
  { to: "/advice", label: "AI Advice" },
  { to: "/profile", label: "User Profile" }
];

export default function App() {
  const { theme, toggleTheme, resetProfile } = useFinancialContext();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100 md:flex">
      <aside className="md:w-72 border-r border-slate-800 p-5 backdrop-blur-sm">
        <h1 className="text-xl font-semibold">AI Financial Advisor</h1>
        <p className="text-sm text-slate-400 mt-1">Plan smarter with Gemini insights</p>

        <nav className="mt-6 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm transition ${
                  isActive ? "bg-brand-600 text-white" : "text-slate-300 hover:bg-slate-800/80"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
          <button
            onClick={toggleTheme}
            className="inline-flex w-full items-center justify-between rounded-lg bg-white/10 px-3 py-2 text-xs font-medium text-slate-100 transition hover:bg-white/15"
          >
            <span>{theme === "dark" ? "🌙 Dark Mode" : "☀️ Light Mode"}</span>
            <span className="text-slate-300">Toggle</span>
          </button>
          <button
            onClick={resetProfile}
            className="mt-3 w-full rounded-lg bg-red-500/20 px-3 py-2 text-xs font-medium text-red-200 transition hover:bg-red-500/30"
          >
            Reset profile & analysis
          </button>
        </div>
      </aside>
      <main className="flex-1 p-4 md:p-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/goals" element={<GoalPlanningPage />} />
          <Route path="/advice" element={<AIAdvicePage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </main>
    </div>
  );
}
