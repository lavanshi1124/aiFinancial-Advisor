import { createContext, useContext, useEffect, useMemo, useState } from "react";

const FinancialContext = createContext(null);

const defaultProfileInput = {
  name: "Aarav Sharma",
  monthly_income: 120000,
  monthly_expenses: 65000,
  current_savings: 250000,
  existing_debt: 180000,
  financial_goal: "Emergency fund + House down payment",
  goal_amount: 500000,
  timeline_months: 36,
  risk_preference: "moderate"
};

const STORAGE_KEY = "ai-financial-advisor:v1";

export function FinancialProvider({ children }) {
  const [profileInput, setProfileInput] = useState(defaultProfileInput);
  const [profile, setProfile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [goalPlan, setGoalPlan] = useState(null);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return;
      const parsed = JSON.parse(stored);
      if (parsed.profileInput) setProfileInput(parsed.profileInput);
      if (parsed.profile) setProfile(parsed.profile);
      if (parsed.analysis) setAnalysis(parsed.analysis);
      if (parsed.goalPlan) setGoalPlan(parsed.goalPlan);
      if (parsed.theme) setTheme(parsed.theme);
    } catch {
      // Ignore invalid localStorage data.
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.body.classList.toggle("light", theme === "light");

    const store = { profileInput, profile, analysis, goalPlan, theme };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }, [profileInput, profile, analysis, goalPlan, theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const resetProfile = () => {
    setProfileInput(defaultProfileInput);
    setProfile(null);
    setAnalysis(null);
    setGoalPlan(null);
  };

  const value = useMemo(
    () => ({
      profileInput,
      setProfileInput,
      profile,
      setProfile,
      analysis,
      setAnalysis,
      goalPlan,
      setGoalPlan,
      theme,
      toggleTheme,
      resetProfile
    }),
    [profileInput, profile, analysis, goalPlan, theme]
  );

  return <FinancialContext.Provider value={value}>{children}</FinancialContext.Provider>;
}

export function useFinancialContext() {
  const context = useContext(FinancialContext);
  if (!context) {
    throw new Error("useFinancialContext must be used within FinancialProvider");
  }
  return context;
}
