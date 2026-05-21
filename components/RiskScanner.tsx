"use client";

import { useState } from "react";

interface RiskFactor {
  score: number;
  level: string;
  detail: string;
}

interface ClimateRiskResponse {
  overallScore: number;
  riskLevel: string;
  factors: {
    flood: RiskFactor;
    wildfire: RiskFactor;
    extremeHeat: RiskFactor;
    seaLevel: RiskFactor;
  };
  summary: string;
  recommendations: string[];
}

function ScoreBar({ label, factor }: { label: string; factor: RiskFactor }) {
  const color =
    factor.score >= 80
      ? "bg-red-500"
      : factor.score >= 60
      ? "bg-orange-400"
      : factor.score >= 30
      ? "bg-yellow-400"
      : "bg-emerald-500";

  const textColor =
    factor.score >= 80
      ? "text-red-700"
      : factor.score >= 60
      ? "text-orange-600"
      : factor.score >= 30
      ? "text-yellow-600"
      : "text-emerald-700";

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        <span className={`text-sm font-semibold ${textColor}`}>
          {factor.level} ({factor.score}/100)
        </span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2.5">
        <div
          className={`${color} h-2.5 rounded-full transition-all duration-700`}
          style={{ width: `${factor.score}%` }}
        />
      </div>
      <p className="text-xs text-slate-500 mt-1">{factor.detail}</p>
    </div>
  );
}

function OverallBadge({ score, level }: { score: number; level: string }) {
  const styles =
    score >= 80
      ? "bg-red-100 text-red-800 border-red-200"
      : score >= 60
      ? "bg-orange-100 text-orange-800 border-orange-200"
      : score >= 30
      ? "bg-yellow-100 text-yellow-800 border-yellow-200"
      : "bg-emerald-100 text-emerald-800 border-emerald-200";

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border font-semibold ${styles}`}>
      <span className="text-2xl font-bold">{score}</span>
      <span>/100 — {level} Risk</span>
    </div>
  );
}

export default function RiskScanner() {
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ClimateRiskResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyze = async () => {
    if (!address.trim()) return;
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await fetch(
        `/api/climate-risk?address=${encodeURIComponent(address)}`
      );
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to analyze address");
      }
      const data = await res.json();
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 w-full max-w-xl mx-auto">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">
        Analyze Property Climate Risk
      </h3>
      <div className="flex gap-2">
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && analyze()}
          placeholder="Enter property address, e.g. 123 Main St, Miami, FL"
          className="flex-1 border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
        <button
          onClick={analyze}
          disabled={loading || !address.trim()}
          className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-medium px-5 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap"
        >
          {loading ? "Analyzing…" : "Analyze Risk"}
        </button>
      </div>

      {loading && (
        <div className="mt-6 flex items-center gap-3 text-slate-500">
          <svg className="animate-spin h-5 w-5 text-emerald-500" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span className="text-sm">Fetching climate data…</span>
        </div>
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6 space-y-5">
          <div>
            <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider font-medium">Overall Risk Score</p>
            <OverallBadge score={result.overallScore} level={result.riskLevel} />
            <p className="text-sm text-slate-600 mt-2">{result.summary}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500 mb-3 uppercase tracking-wider font-medium">Risk Factors</p>
            <ScoreBar label="Flood Risk" factor={result.factors.flood} />
            <ScoreBar label="Wildfire Risk" factor={result.factors.wildfire} />
            <ScoreBar label="Extreme Heat" factor={result.factors.extremeHeat} />
            <ScoreBar label="Sea Level Rise" factor={result.factors.seaLevel} />
          </div>

          {result.recommendations.length > 0 && (
            <div>
              <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider font-medium">Recommendations</p>
              <ul className="space-y-1">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
