import RiskScanner from "@/components/RiskScanner";

const riskFactors = [
  {
    icon: "🌊",
    title: "Flood Risk",
    description:
      "FEMA flood zone mapping cross-referenced with elevation data and historical flood event records.",
  },
  {
    icon: "🔥",
    title: "Wildfire",
    description:
      "State and county-level wildfire probability models based on vegetation, climate, and historical burn data.",
  },
  {
    icon: "🌡️",
    title: "Extreme Heat",
    description:
      "7-day and 30-year projected temperature trends, urban heat island effects, and cooling degree days.",
  },
  {
    icon: "🌊",
    title: "Sea Level Rise",
    description:
      "NOAA coastal elevation models combined with IPCC sea level projections through 2100.",
  },
  {
    icon: "🌀",
    title: "Storm Surge",
    description:
      "Hurricane storm surge vulnerability mapping for coastal and near-coastal properties.",
  },
  {
    icon: "☀️",
    title: "Drought",
    description:
      "Palmer Drought Severity Index trends and groundwater depletion risk for water-dependent assets.",
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "$49",
    period: "per report",
    description: "Perfect for individual investors or one-off due diligence.",
    features: [
      "Full climate risk score (0–100)",
      "4 risk factor breakdown",
      "PDF report export",
      "FEMA flood zone data",
      "Wildfire & heat analysis",
      "Recommendations summary",
    ],
    cta: "Buy a Report",
    highlight: false,
  },
  {
    name: "Agency",
    price: "$199",
    period: "per month",
    description: "For brokers and property managers running regular assessments.",
    features: [
      "100 reports/month",
      "Everything in Starter",
      "Team dashboard",
      "Bulk address upload (CSV)",
      "30-year climate projections",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "$999",
    period: "per month",
    description: "Full API access for lenders, insurers, and data platforms.",
    features: [
      "Unlimited API calls",
      "Everything in Agency",
      "REST API + webhooks",
      "Custom risk weighting",
      "SLA & dedicated support",
      "White-label PDF reports",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

export default function Home() {
  return (
    <div className="bg-white text-slate-800 min-h-screen">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌍</span>
            <span className="text-xl font-bold text-slate-900">ClimateIQ</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600 font-medium">
            <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">How it works</a>
            <a href="#risk-factors" className="hover:text-emerald-600 transition-colors">Risk Factors</a>
            <a href="#pricing" className="hover:text-emerald-600 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Sign In
            </button>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white pt-20 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.08),_transparent_60%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-emerald-200">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Climate disclosure mandates are here
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Know Your Property&apos;s{" "}
              <span className="text-emerald-600">Climate Future</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Instant, address-level climate risk scores for real estate professionals.
              Make smarter investment, lending, and insurance decisions — backed by
              live FEMA, NOAA, and meteorological data.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-base">
                Get Your First Report — $49
              </button>
              <button className="border border-slate-300 hover:border-slate-400 text-slate-700 font-semibold px-6 py-3 rounded-xl transition-colors text-base">
                View Sample Report →
              </button>
            </div>
          </div>

          {/* Risk Scanner Widget */}
          <div>
            <RiskScanner />
          </div>
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="border-y border-slate-100 bg-slate-50 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { value: "2.4M+", label: "Properties Scored" },
              { value: "47", label: "States Covered" },
              { value: "15 min", label: "Avg time saved per deal" },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-4xl font-extrabold text-emerald-600">{value}</p>
                <p className="text-slate-600 mt-1 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              From address to actionable risk intelligence in under 30 seconds.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                step: "01",
                title: "Enter Any Address",
                description:
                  "Type in any US property address — residential, commercial, or vacant land. No account required for your first report.",
              },
              {
                step: "02",
                title: "We Pull Live Data",
                description:
                  "ClimateIQ instantly queries FEMA flood maps, NOAA weather stations, wildfire databases, and sea level models.",
              },
              {
                step: "03",
                title: "Get Your Risk Score",
                description:
                  "Receive a 0–100 composite score with factor breakdowns, 30-year projections, and actionable recommendations.",
              },
            ].map(({ step, title, description }) => (
              <div key={step} className="relative">
                <div className="text-6xl font-black text-emerald-100 mb-4 select-none">{step}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Factors */}
      <section id="risk-factors" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Six Climate Risk Vectors</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Each property is evaluated across six scientifically-grounded risk dimensions.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {riskFactors.map(({ icon, title, description }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg text-slate-600 max-w-xl mx-auto">
              Pay per report or subscribe for volume — no hidden fees, cancel any time.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {pricingTiers.map(({ name, price, period, description, features, cta, highlight }) => (
              <div
                key={name}
                className={`rounded-2xl p-8 border ${
                  highlight
                    ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500 shadow-lg"
                    : "border-slate-200 bg-white"
                }`}
              >
                {highlight && (
                  <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-slate-900 mb-1">{name}</h3>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-extrabold text-slate-900">{price}</span>
                  <span className="text-slate-500 mb-1">/{period}</span>
                </div>
                <p className="text-slate-600 text-sm mb-6">{description}</p>
                <ul className="space-y-2 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                      <span className="text-emerald-500 font-bold">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
                    highlight
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                      : "border border-slate-300 hover:border-emerald-500 hover:text-emerald-700 text-slate-700"
                  }`}
                >
                  {cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-emerald-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Climate risk is priced in. Are you?
          </h2>
          <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
            Lenders and insurers already have this data. Get the same intelligence
            to negotiate better terms, identify hidden risks, and protect your portfolio.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-white text-emerald-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-emerald-50 transition-colors text-base">
              Analyze Your First Property — Free
            </button>
            <button className="border border-emerald-400 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-emerald-700 transition-colors text-base">
              Schedule a Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🌍</span>
                <span className="text-white font-bold">ClimateIQ</span>
              </div>
              <p className="text-sm leading-relaxed">
                Climate risk intelligence for modern real estate professionals.
              </p>
            </div>
            {[
              {
                heading: "Product",
                links: ["Risk Reports", "API Access", "Integrations", "Changelog"],
              },
              {
                heading: "Company",
                links: ["About", "Blog", "Careers", "Press"],
              },
              {
                heading: "Legal",
                links: ["Privacy Policy", "Terms of Service", "Data Sources", "Disclosures"],
              },
            ].map(({ heading, links }) => (
              <div key={heading}>
                <h4 className="text-white font-semibold mb-3 text-sm">{heading}</h4>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm hover:text-white transition-colors">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-sm">
            <p>© 2026 ClimateIQ, Inc. All rights reserved.</p>
            <p>
              Data sources: FEMA NFHL · NOAA · Open-Meteo · USGS · IPCC AR6
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
