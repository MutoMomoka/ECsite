import express from "express";
import cors from "cors";
import { initDb } from "./db.js";
import { computeMetricsFromEvents } from "./metrics.js";

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;
const DB_FILE = process.env.DB_FILE || "./logs.sqlite";

const app = express();

const {
  insertEvent,
  upsertSession,
  incClick,
  markPurchase,
  updateLastRoute,
  setEndedAt,
  getSummary,
  getEventsByParticipant,
  getEventsBySession,
} = initDb(DB_FILE);

// =====================
// CORS
// =====================
const corsOptions = {
  origin: true,
  credentials: true,
};
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

// body parse
app.use(express.json({ limit: "1mb" }));

// =====================
// helpers
// =====================
function safeJsonParse(s) {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

/**
 * meta.session_condition 例:
 * "study=exp1;trial=0;exp=fast;ui=none"
 */
function parseConditionString(sessionCondition) {
  const out = { study: "unknown", trial: null, exp: "unknown", ui_type: "unknown" };
  if (!sessionCondition) return out;

  const parts = String(sessionCondition).split(";");
  for (const p of parts) {
    const [k, v] = p.split("=");
    if (!k) continue;
    const key = k.trim();
    const val = (v ?? "").trim();
    if (!val) continue;

    if (key === "study") out.study = val;
    if (key === "trial") {
      const n = Number(val);
      out.trial = Number.isFinite(n) ? n : out.trial;
    }
    if (key === "exp") out.exp = val;
    if (key === "ui") out.ui_type = val;
  }

  // ui が入ってなくて exp1 の場合など
  if (out.ui_type === "unknown") out.ui_type = "none";
  return out;
}

/**
 * events の meta から session_condition を拾って exp/ui を決める
 * - 基本は「最後に入ってる session_condition」を採用（最新が正）
 */
function extractConditionFromEvents(events) {
  let lastSeen = null;

  for (let i = events.length - 1; i >= 0; i--) {
    const e = events[i];
    if (!e) continue;

    const metaObj =
      typeof e.meta === "string" ? safeJsonParse(e.meta) : e.meta ?? null;

    const sc = metaObj?.session_condition;
    if (sc) {
      lastSeen = sc;
      break;
    }
  }

  // fallback：無い場合は unknown
  return parseConditionString(lastSeen);
}

// =====================
// Health
// =====================
app.get("/health", (_, res) => res.json({ ok: true }));

// =====================
// POST /api/log
// body: { ts, participantId, sessionId, type, route, ui, meta }
// =====================
app.post("/api/log", (req, res) => {
  try {
    const body = req.body || {};
    const ts = Number(body.ts || Date.now());
    const participant_id = String(body.participantId || "");
    const session_id = String(body.sessionId || "");
    const type = String(body.type || "");
    const route = body.route ? String(body.route) : null;
    const ui = body.ui ? String(body.ui) : null;
    const meta = body.meta ? JSON.stringify(body.meta) : null;

    if (!participant_id || !session_id || !type) {
      return res
        .status(400)
        .json({ ok: false, error: "participantId/sessionId/type are required" });
    }

    // sessions upsert（ui だけ保持している現設計のまま）
    if (type === "session_start") {
      upsertSession.run({
        session_id,
        participant_id,
        ui,
        started_at: ts,
        first_route: route,
        last_route: route,
      });
    } else {
      upsertSession.run({
        session_id,
        participant_id,
        ui,
        started_at: null,
        first_route: null,
        last_route: route,
      });
    }

    // event insert
    insertEvent.run({
      ts,
      participant_id,
      session_id,
      type,
      route,
      ui,
      meta,
    });

    // derived updates
    if (type === "click") incClick.run({ session_id, route });
    if (type === "route") updateLastRoute.run({ session_id, route });
    if (type === "purchase_complete") markPurchase.run({ session_id, ts, route });
    if (type === "session_end") setEndedAt.run({ session_id, ts });

    return res.json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: "server error" });
  }
});

// =====================
// Admin
// =====================
app.get("/admin", (_, res) => {
  res.sendFile(new URL("./admin.html", import.meta.url).pathname);
});

app.get("/api/admin/summary", (_, res) => {
  const rows = getSummary.all();
  res.json(rows);
});

app.get("/api/admin/events", (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.json([]);

  const bySession = getEventsBySession.all(q);
  if (bySession.length) return res.json(bySession);

  const byParticipant = getEventsByParticipant.all(q);
  return res.json(byParticipant);
});

// =====================
// Admin Summary v2（metrics.js 統一版）
// ここで exp/ui_type を events の meta.session_condition から確定させる
// =====================
app.get("/api/admin/summary2", (_, res) => {
  const rows = getSummary.all();

  const out = rows.map((r) => {
    const events = getEventsBySession.all(r.session_id);
    const m = computeMetricsFromEvents(events);

    const durationMs =
      r.started_at && r.ended_at
        ? Math.max(0, r.ended_at - r.started_at)
        : null;

    // ✅ 追加：実験条件を meta から復元
    const cond = extractConditionFromEvents(events);

    return {
      participant_id: r.participant_id,
      session_id: r.session_id,

      // ✅ 追加：Adminで絞り込める列
      exp: cond.exp ?? "unknown",
      ui_type: cond.ui_type ?? "unknown",

      // 既存互換
      ui: r.ui ?? "",

      started_at: r.started_at ?? null,
      ended_at: r.ended_at ?? null,
      duration_ms: durationMs,

      // ===== 指標 =====
      route_count: m.route_count,
      unique_routes: m.unique_routes,
      product_views: m.product_views,

      revisit_count: m.revisit_count,
      bounce_count: m.bounce_count,
      backtrack_count: m.backtrack_count,
      hesitation_score: m.hesitation_score,

      path_efficiency: m.path_efficiency,
      revisit_rate: m.revisit_rate,
      backtrack_rate: m.backtrack_rate,
      is_linear_purchase: m.is_linear_purchase,

      purchase_qty: m.purchase_qty,
      outcome: m.outcome,
      dropout_page_type: m.dropout_page_type,

      first_route: r.first_route ?? "",
      last_route: r.last_route ?? "",
    };
  });

  res.json(out);
});

// =====================
// CSV export（summary2 をCSVで） + フィルタ対応
// /api/admin/export.csv?exp=baseline&ui=progress
// =====================
app.get("/api/admin/export.csv", (req, res) => {
  const expFilter = String(req.query.exp ?? "").trim().toLowerCase();
  const uiFilter = String(req.query.ui ?? "").trim().toLowerCase();

  const rows = getSummary.all();

  let list = rows.map((r) => {
    const events = getEventsBySession.all(r.session_id);
    const m = computeMetricsFromEvents(events);

    const durationMs =
      r.started_at && r.ended_at ? Math.max(0, r.ended_at - r.started_at) : "";

    // ✅ ここが変更：route ではなく meta から復元
    const cond = extractConditionFromEvents(events);
    const exp = (cond.exp ?? "unknown").toLowerCase();
    const uiType = (cond.ui_type ?? "unknown").toLowerCase();

    return {
      participant_id: r.participant_id,
      session_id: r.session_id,

      exp,
      ui_type: uiType,

      // 既存互換
      ui: r.ui ?? "",

      started_at: r.started_at ?? "",
      ended_at: r.ended_at ?? "",
      duration_ms: durationMs,

      route_count: m.route_count,
      unique_routes: m.unique_routes,
      product_views: m.product_views,

      revisit_count: m.revisit_count,
      bounce_count: m.bounce_count,
      backtrack_count: m.backtrack_count,
      hesitation_score: m.hesitation_score,

      path_efficiency: m.path_efficiency,
      is_linear_purchase: m.is_linear_purchase,

      purchase_qty: m.purchase_qty,
      outcome: m.outcome,
      dropout_page_type: m.dropout_page_type,

      first_route: r.first_route ?? "",
      last_route: r.last_route ?? "",
    };
  });

  if (expFilter) list = list.filter((row) => String(row.exp) === expFilter);
  if (uiFilter) list = list.filter((row) => String(row.ui_type) === uiFilter);

  const columns = [
    "participant_id",
    "session_id",
    "exp",
    "ui_type",
    "ui",
    "started_at",
    "ended_at",
    "duration_ms",

    "route_count",
    "unique_routes",
    "product_views",

    "revisit_count",
    "bounce_count",
    "backtrack_count",
    "hesitation_score",

    "path_efficiency",
    "is_linear_purchase",

    "purchase_qty",
    "outcome",
    "dropout_page_type",

    "first_route",
    "last_route",
  ];

  const header = columns.join(",");
  const esc = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  const lines = list.map((row) => columns.map((k) => esc(row[k])).join(","));
  const csv = [header, ...lines].join("\n");

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="summary.csv"');
  res.send(csv);
});

// =====================
// Listen
// =====================
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Log server running on http://localhost:${PORT}`);
  console.log(`Admin: http://localhost:${PORT}/admin`);
});
