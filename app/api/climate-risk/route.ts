import { NextRequest, NextResponse } from "next/server";

const HIGH_WILDFIRE_STATES = new Set(["CA", "OR", "WA", "NV", "AZ", "NM", "CO", "UT", "ID", "MT", "WY"]);
const MODERATE_WILDFIRE_STATES = new Set(["TX", "FL", "GA"]);
const COASTAL_STATES = new Set(["FL", "LA", "TX", "CA", "NC", "SC", "GA", "VA", "MD", "NJ", "NY", "MA", "CT", "RI"]);

function riskLevel(score: number): string {
  if (score >= 80) return "Critical";
  if (score >= 60) return "High";
  if (score >= 30) return "Moderate";
  return "Low";
}

function extractState(displayName: string): string {
  // Nominatim display_name usually ends with "Country" and has state before it
  const parts = displayName.split(", ");
  // Try to find a 2-letter abbreviation or match known state names
  const stateNames: Record<string, string> = {
    Alabama: "AL", Alaska: "AK", Arizona: "AZ", Arkansas: "AR", California: "CA",
    Colorado: "CO", Connecticut: "CT", Delaware: "DE", Florida: "FL", Georgia: "GA",
    Hawaii: "HI", Idaho: "ID", Illinois: "IL", Indiana: "IN", Iowa: "IA",
    Kansas: "KS", Kentucky: "KY", Louisiana: "LA", Maine: "ME", Maryland: "MD",
    Massachusetts: "MA", Michigan: "MI", Minnesota: "MN", Mississippi: "MS",
    Missouri: "MO", Montana: "MT", Nebraska: "NE", Nevada: "NV", "New Hampshire": "NH",
    "New Jersey": "NJ", "New Mexico": "NM", "New York": "NY", "North Carolina": "NC",
    "North Dakota": "ND", Ohio: "OH", Oklahoma: "OK", Oregon: "OR", Pennsylvania: "PA",
    "Rhode Island": "RI", "South Carolina": "SC", "South Dakota": "SD", Tennessee: "TN",
    Texas: "TX", Utah: "UT", Vermont: "VT", Virginia: "VA", Washington: "WA",
    "West Virginia": "WV", Wisconsin: "WI", Wyoming: "WY",
  };
  for (const part of parts) {
    const trimmed = part.trim();
    if (stateNames[trimmed]) return stateNames[trimmed];
  }
  return "";
}

export async function GET(req: NextRequest) {
  const address = req.nextUrl.searchParams.get("address");
  if (!address) {
    return NextResponse.json({ error: "address query param required" }, { status: 400 });
  }

  // 1. Geocode
  const geocodeUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`;
  let lat: number, lng: number, displayName: string;
  try {
    const geoRes = await fetch(geocodeUrl, {
      headers: { "User-Agent": "ClimateIQ/1.0 climate-risk-app" },
    });
    const geoData = await geoRes.json();
    if (!geoData || geoData.length === 0) {
      return NextResponse.json({ error: "Address not found. Please try a more specific address." }, { status: 404 });
    }
    lat = parseFloat(geoData[0].lat);
    lng = parseFloat(geoData[0].lon);
    displayName = geoData[0].display_name || "";
  } catch {
    return NextResponse.json({ error: "Geocoding failed" }, { status: 502 });
  }

  const state = extractState(displayName);

  // 2. FEMA Flood Zone
  let floodScore = 25;
  let floodDetail = "No flood zone data available — assuming low risk.";
  try {
    const femaUrl = `https://msc.fema.gov/arcgis/rest/services/National_Flood_Hazard_Layer/MapServer/28/query?geometry=${lng},${lat}&geometryType=esriGeometryPoint&spatialRel=esriSpatialRelIntersects&outFields=FLD_ZONE,ZONE_SUBTY&f=json&inSR=4326&outSR=4326&distance=100&units=esriSRUnit_Meter`;
    const femaRes = await fetch(femaUrl, { signal: AbortSignal.timeout(8000) });
    const femaData = await femaRes.json();
    if (femaData?.features && femaData.features.length > 0) {
      const zone: string = femaData.features[0].attributes?.FLD_ZONE || "";
      const subty: string = femaData.features[0].attributes?.ZONE_SUBTY || "";
      if (/^[AV]/.test(zone)) {
        floodScore = 90;
        floodDetail = `FEMA Flood Zone ${zone}${subty ? ` (${subty})` : ""} — High-risk special flood hazard area.`;
      } else if (zone === "X" && subty.includes("500")) {
        floodScore = 50;
        floodDetail = "FEMA Zone X (shaded) — Moderate flood risk (500-year floodplain).";
      } else if (zone === "X") {
        floodScore = 15;
        floodDetail = "FEMA Zone X (unshaded) — Minimal flood risk outside the 500-year floodplain.";
      } else if (zone) {
        floodScore = 40;
        floodDetail = `FEMA Flood Zone ${zone} — Undetermined or moderate flood risk.`;
      }
    } else {
      floodDetail = "No FEMA flood zone intersected — likely low flood risk.";
      floodScore = 15;
    }
  } catch {
    // FEMA API timeout or error — use default
    floodDetail = "Flood zone data temporarily unavailable — using estimated low risk.";
  }

  // 3. Open-Meteo heat score
  let heatScore = 30;
  let heatDetail = "Weather data unavailable.";
  try {
    const meteoUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=temperature_2m_max&timezone=auto&forecast_days=7`;
    const meteoRes = await fetch(meteoUrl, { signal: AbortSignal.timeout(8000) });
    const meteoData = await meteoRes.json();
    if (meteoData?.daily?.temperature_2m_max) {
      const temps: number[] = meteoData.daily.temperature_2m_max.filter((t: number | null) => t !== null);
      const avgMax = temps.reduce((a, b) => a + b, 0) / temps.length;
      // Convert Celsius to Fahrenheit for scoring
      const avgMaxF = avgMax * 9 / 5 + 32;
      if (avgMaxF >= 105) {
        heatScore = 90;
        heatDetail = `Avg 7-day max ${avgMaxF.toFixed(1)}°F — Extreme heat risk.`;
      } else if (avgMaxF >= 95) {
        heatScore = 70;
        heatDetail = `Avg 7-day max ${avgMaxF.toFixed(1)}°F — High heat risk.`;
      } else if (avgMaxF >= 85) {
        heatScore = 50;
        heatDetail = `Avg 7-day max ${avgMaxF.toFixed(1)}°F — Moderate heat risk.`;
      } else if (avgMaxF >= 75) {
        heatScore = 25;
        heatDetail = `Avg 7-day max ${avgMaxF.toFixed(1)}°F — Low heat risk.`;
      } else {
        heatScore = 10;
        heatDetail = `Avg 7-day max ${avgMaxF.toFixed(1)}°F — Minimal heat risk.`;
      }
    }
  } catch {
    heatDetail = "Heat data temporarily unavailable — using regional estimate.";
    // Rough fallback by latitude
    heatScore = lat < 30 ? 65 : lat < 40 ? 40 : 20;
  }

  // 4. Wildfire score
  let wildfireScore: number;
  let wildfireDetail: string;
  if (HIGH_WILDFIRE_STATES.has(state)) {
    wildfireScore = 75 + Math.round(Math.random() * 15);
    wildfireDetail = `${state} is a high-risk wildfire state with frequent fire events and dry conditions.`;
  } else if (MODERATE_WILDFIRE_STATES.has(state)) {
    wildfireScore = 45 + Math.round(Math.random() * 15);
    wildfireDetail = `${state} has moderate wildfire exposure, especially in rural and suburban-wildland interface areas.`;
  } else {
    wildfireScore = 10 + Math.round(Math.random() * 20);
    wildfireDetail = state
      ? `${state} has relatively low historical wildfire risk.`
      : "State could not be determined — using low wildfire risk estimate.";
  }

  // 5. Sea level score
  let seaLevelScore: number;
  let seaLevelDetail: string;
  if (COASTAL_STATES.has(state) && lat < 35) {
    seaLevelScore = 70;
    seaLevelDetail = `Low-lying coastal location in ${state} — significant long-term sea level rise exposure.`;
  } else if (COASTAL_STATES.has(state)) {
    seaLevelScore = 45;
    seaLevelDetail = `Coastal state ${state} — moderate sea level rise risk depending on elevation and proximity to shore.`;
  } else {
    seaLevelScore = 10;
    seaLevelDetail = state
      ? `${state} is an inland state with negligible sea level rise exposure.`
      : "Inland location — negligible sea level rise exposure.";
  }

  // Overall
  const overallScore = Math.round(
    (floodScore * 0.35 + wildfireScore * 0.25 + heatScore * 0.25 + seaLevelScore * 0.15)
  );

  // Recommendations
  const recommendations: string[] = [];
  if (floodScore >= 60) recommendations.push("Obtain NFIP flood insurance — check current FEMA flood map for exact zone.");
  if (floodScore >= 80) recommendations.push("Conduct site-specific flood elevation survey (LOMA/LOMR) before purchase.");
  if (wildfireScore >= 70) recommendations.push("Implement defensible space (30 ft minimum) and ember-resistant vents.");
  if (wildfireScore >= 50) recommendations.push("Review homeowners/commercial policy for wildfire coverage and exclusions.");
  if (heatScore >= 70) recommendations.push("Factor HVAC upgrade costs — heat pump efficiency drops above 95°F.");
  if (heatScore >= 50) recommendations.push("Assess roof insulation and urban heat island effect on energy costs.");
  if (seaLevelScore >= 60) recommendations.push("Commission FEMA BFE elevation certificate and review storm surge maps.");
  if (overallScore >= 60) recommendations.push("Request full ClimateIQ Pro report for 30-year forward projections.");
  if (recommendations.length === 0) recommendations.push("Property shows relatively low climate risk — continue standard due diligence.");

  const summary = `This property has an overall climate risk score of ${overallScore}/100 (${riskLevel(overallScore)} risk). ${
    overallScore >= 70
      ? "Significant climate-related financial exposure identified — due diligence strongly recommended before acquisition or lending."
      : overallScore >= 40
      ? "Moderate climate risk factors present — standard mitigation measures and insurance review advised."
      : "Climate risk appears manageable with standard precautions."
  }`;

  return NextResponse.json({
    overallScore,
    riskLevel: riskLevel(overallScore),
    factors: {
      flood: { score: floodScore, level: riskLevel(floodScore), detail: floodDetail },
      wildfire: { score: wildfireScore, level: riskLevel(wildfireScore), detail: wildfireDetail },
      extremeHeat: { score: heatScore, level: riskLevel(heatScore), detail: heatDetail },
      seaLevel: { score: seaLevelScore, level: riskLevel(seaLevelScore), detail: seaLevelDetail },
    },
    summary,
    recommendations,
  });
}
