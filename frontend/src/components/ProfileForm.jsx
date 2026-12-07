import { useState } from "react";
import { createProfile } from "../lib/api";
import { useFinancialContext } from "../state/FinancialContext";

const fieldClass =
  "w-full rounded-lg border border-slate-700 bg-slate-950/50 px-3 py-2 text-slate-100 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30";

export default function ProfileForm() {
  const { profileInput, setProfileInput, setProfile, setAnalysis, setGoalPlan, resetProfile } = useFinancialContext();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (key, value) => {
    setProfileInput((prev) => ({ ...prev, [key]: value }));
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    if (!profileInput.name || !profileInput.monthly_income || !profileInput.monthly_expenses || !profileInput.goal_amount || !profileInput.timeline_months) {
      setMessage("Please fill in all required fields before saving.");
      setLoading(false);
      return;
    }

    try {
      const payload = {
        ...profileInput,
        monthly_income: Number(profileInput.monthly_income),
        monthly_expenses: Number(profileInput.monthly_expenses),
        current_savings: Number(profileInput.current_savings),
        existing_debt: Number(profileInput.existing_debt),
        goal_amount: Number(profileInput.goal_amount),
        timeline_months: Number(profileInput.timeline_months)
      };
      const savedProfile = await createProfile(payload);
      setProfile(savedProfile);
      setAnalysis(null);
      setGoalPlan(null);
      setMessage(`Profile saved (ID: ${savedProfile.id}).`);
    } catch (error) {
      setMessage(error?.response?.data?.detail || "Failed to save profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-4 shadow-sm backdrop-blur">
      <h3 className="text-lg font-semibold">Financial Profile Input</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <input className={fieldClass} placeholder="Name" value={profileInput.name} onChange={(e) => handleChange("name", e.target.value)} />
        <input
          className={fieldClass}
          placeholder="Monthly Income"
          type="number"
          value={profileInput.monthly_income}
          onChange={(e) => handleChange("monthly_income", e.target.value)}
        />
        <input
          className={fieldClass}
          placeholder="Monthly Expenses"
          type="number"
          value={profileInput.monthly_expenses}
          onChange={(e) => handleChange("monthly_expenses", e.target.value)}
        />
        <input
          className={fieldClass}
          placeholder="Current Savings"
          type="number"
          value={profileInput.current_savings}
          onChange={(e) => handleChange("current_savings", e.target.value)}
        />
        <input
          className={fieldClass}
          placeholder="Existing Debt"
          type="number"
          value={profileInput.existing_debt}
          onChange={(e) => handleChange("existing_debt", e.target.value)}
        />
        <input
          className={fieldClass}
          placeholder="Financial Goal"
          value={profileInput.financial_goal}
          onChange={(e) => handleChange("financial_goal", e.target.value)}
        />
        <input
          className={fieldClass}
          placeholder="Target Goal Amount"
          type="number"
          value={profileInput.goal_amount}
          onChange={(e) => handleChange("goal_amount", e.target.value)}
        />
        <input
          className={fieldClass}
          placeholder="Timeline (months)"
          type="number"
          value={profileInput.timeline_months}
          onChange={(e) => handleChange("timeline_months", e.target.value)}
        />
        <select
          className={fieldClass}
          value={profileInput.risk_preference}
          onChange={(e) => handleChange("risk_preference", e.target.value)}
        >
          <option value="low">Low Risk</option>
          <option value="moderate">Moderate Risk</option>
          <option value="high">High Risk</option>
        </select>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          className="rounded-lg bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>
        <button
          type="button"
          onClick={() => {
            resetProfile();
            setMessage("");
          }}
          className="rounded-lg bg-white/10 px-4 py-2 font-medium text-white hover:bg-white/15"
        >
          Reset to defaults
        </button>
      </div>
      {message ? <p className="text-sm text-slate-200">{message}</p> : null}
    </form>
  );
}
