const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

const state = {
  simulationOnly: true,
  warehouseW1Liters: 250,
  routeClosed: false,
  unmetDemand: 500,
  incidents: [],
  auditLog: [],
  lastUpdatedAt: new Date().toISOString(),
};

function touchState() {
  state.lastUpdatedAt = new Date().toISOString();
}

function addAudit(action, detail) {
  state.auditLog.unshift({
    id: `AUD_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    action,
    detail,
    at: new Date().toISOString(),
  });
  state.auditLog = state.auditLog.slice(0, 300);
  touchState();
}

function validCoords(coords) {
  if (!coords || typeof coords.lat !== "number" || typeof coords.lng !== "number") {
    return false;
  }
  return Number.isFinite(coords.lat) &&
    Number.isFinite(coords.lng) &&
    coords.lat >= -90 && coords.lat <= 90 &&
    coords.lng >= -180 && coords.lng <= 180;
}

// Transparent rule-based prototype analysis. This is not a trained ML model.
function analyzeIncident({ text = "", category = "water", language = "en-IN", coords = null }) {
  const value = String(text).toLowerCase();
  let priority = category === "medical" ? "CRITICAL" : "HIGH";
  let riskLevel = priority;
  const criticalTerms = [
    "trapped", "stranded", "injured", "bleeding", "pregnant", "救", "చిక్క", "గాయ",
    "ఆసుపత్రి", "అత్యవసర", "బాధ", "saayam", "rescue", "medical", "emergency",
    "फंसे", "घायल", "मदद", "अस्पताल"
  ];
  const urgentTerms = [
    "water entering", "house flooded", "rising water", "no drinking water",
    "నీళ్లు", "ముంపు", "వరద", "ఆహారం", "ఆకలి", "पानी", "बाढ़", "खाना"
  ];
  if (criticalTerms.some((term) => value.includes(term))) {
    priority = "CRITICAL";
    riskLevel = "CRITICAL";
  } else if (urgentTerms.some((term) => value.includes(term))) {
    priority = "HIGH";
    riskLevel = "HIGH";
  }
  return {
    analysisOnly: true,
    method: "RULE_BASED_DEMO",
    priority,
    riskLevel,
    suggestedCategory: category,
    language,
    locationValid: coords ? validCoords(coords) : false,
    note: "Prototype keyword analysis only. Coordinator must verify; no automatic dispatch.",
  };
}

app.get("/api/v1/health", (req, res) => {
  res.json({ ok: true, service: "SAHAAYAGRID Backend", simulationOnly: true, at: new Date().toISOString() });
});

app.get("/api/v1/state", (req, res) => {
  res.json(state);
});

app.post("/api/v1/analysis", (req, res) => {
  const result = analyzeIncident(req.body || {});
  addAudit("AI_ANALYSIS", `Rule-based demo analysis: ${result.priority}; analysisOnly=true`);
  res.json(result);
});

app.post("/api/v1/gps/validate", (req, res) => {
  const coords = req.body && req.body.coords;
  const valid = validCoords(coords);
  res.json({
    valid,
    coords: valid ? { lat: coords.lat, lng: coords.lng, sim: Boolean(coords.sim) } : null,
    message: valid ? "Coordinates are within valid latitude/longitude ranges." : "Invalid GPS coordinates.",
    simulationOnly: true,
  });
});

app.post("/api/v1/incidents/sync", (req, res) => {
  const items = Array.isArray(req.body.items) ? req.body.items : [];
  const acceptedClientIds = [];
  const rejected = [];

  for (const item of items) {
    if (!item || typeof item.clientId !== "string" || !item.clientId.trim()) {
      rejected.push({ clientId: null, reason: "Missing clientId" });
      continue;
    }

    const existing = state.incidents.find((x) => x.clientId === item.clientId);
    if (existing) {
      acceptedClientIds.push(item.clientId);
      continue;
    }

    const coords = validCoords(item.coords) ? item.coords : null;
    const analysis = analyzeIncident({
      text: item.originalText || "",
      category: item.category || "water",
      language: item.language || "en-IN",
      coords,
    });

    const record = {
      id: `INC_${Date.now()}_${Math.floor(Math.random() * 100000)}`,
      clientId: item.clientId,
      language: item.language || "en-IN",
      originalText: String(item.originalText || "").slice(0, 2000),
      category: item.category || "water",
      coords,
      gpsValid: Boolean(coords),
      analysisOnly: true,
      analysis,
      status: "SYNCED_REVIEW",
      priority: analysis.priority,
      createdAt: item.createdAt || new Date().toISOString(),
    };

    state.incidents.unshift(record);
    acceptedClientIds.push(item.clientId);
    addAudit("SYNC_DRAFT", `${record.id} (${record.priority}) synced as analysisOnly`);
  }

  res.json({
    ok: true,
    acceptedClientIds,
    rejected,
    count: acceptedClientIds.length,
    state,
  });
});

app.post("/api/v1/incidents/:id/status", (req, res) => {
  const inc = state.incidents.find((x) => x.id === req.params.id);
  if (!inc) return res.status(404).json({ error: "Incident not found" });

  const allowed = ["SYNCED_REVIEW", "ASSIGNED", "EN_ROUTE", "DELIVERED"];
  const nextStatus = String((req.body && req.body.status) || "ASSIGNED");
  if (!allowed.includes(nextStatus)) {
    return res.status(400).json({ error: "Invalid incident status" });
  }

  inc.status = nextStatus;
  addAudit("STATUS_UPDATE", `${inc.id} -> ${inc.status}`);
  res.json({ ok: true, incident: inc, state });
});

app.post("/api/v1/simulations/route-closure", (req, res) => {
  state.routeClosed = !state.routeClosed;
  state.unmetDemand = state.routeClosed ? 870 : 500;
  addAudit(
    "ROUTE_SIM",
    state.routeClosed
      ? "RT_W1_VA CLOSED (500 -> 870, +370, requiresCoordinatorApproval: true)"
      : "RT_W1_VA REOPENED"
  );
  res.json({
    simulationOnly: true,
    requiresCoordinatorApproval: true,
    delta: state.routeClosed ? 370 : 0,
    state,
  });
});

// Demonstration-only route alternatives; these are not live road directions.
app.post("/api/v1/simulations/route-plan", (req, res) => {
  const start = [16.4307, 80.5503];
  const end = [16.4620, 80.5820];
  const alternateWaypoints = [
    start,
    [16.4400, 80.5560],
    [16.4510, 80.5650],
    end,
  ];
  const direct = [start, end];
  const chosen = state.routeClosed ? alternateWaypoints : direct;
  const result = {
    simulationOnly: true,
    requiresCoordinatorApproval: true,
    routeStatus: state.routeClosed ? "PRIMARY_CLOSED_ALTERNATE_SIMULATED" : "PRIMARY_OPEN",
    routeName: state.routeClosed ? "Simulated alternate route" : "Primary route (simulation)",
    coordinates: chosen,
    warning: "Not connected to live maps, flood sensors, or road-closure feeds. Verify locally before any real-world use.",
  };
  addAudit("ROUTE_PLAN_SIM", result.routeName);
  res.json(result);
});

app.post("/api/v1/stock/reserve", (req, res) => {
  const liters = Number((req.body && req.body.liters) || 50);
  if (!Number.isFinite(liters) || liters <= 0 || liters > 10000) {
    return res.status(400).json({ error: "Invalid reservation amount" });
  }
  if (state.warehouseW1Liters < liters) {
    return res.status(400).json({ error: "Insufficient W1 stock" });
  }
  const before = state.warehouseW1Liters;
  state.warehouseW1Liters -= liters;
  addAudit("STOCK_LOCK", `W1 ${before}L -> ${state.warehouseW1Liters}L`);
  res.json({ ok: true, state });
});

app.listen(4000, () => {
  console.log("SAHAAYAGRID Backend running on http://localhost:4000");
});
