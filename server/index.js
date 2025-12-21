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
// CORS（重要）
// =====================
// ・localhost:5173（ローカルフロント）
// ・Netlify（https）
// など様々なoriginから来る想定なので、開発用は origin:true でOK。
// 今のエラーは "credentials include" 前提でブラウザがpreflightするので
// Access-Control-Allow-Credentials: true を返す必要がある。
const corsOptions = {
  origin: true,
  credentials: true,
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions)); // preflight を確実に通す

// body parse
app.use(express.json({ limit: "1mb" }));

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

    // sessions upsert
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

  // session_id として一致するならセッション優先
  const bySession = getEventsBySession.all(q);
  if (bySession.length) return res.json(bySession);

  // なければ participant_id
  const byParticipant = getEventsByParticipant.all(q);
  return res.json(byParticipant);
});

// =====================
// Admin Summary v2（metrics.js 統一版）
// =====================
app.get("/api/admin/summary2", (_, res) => {
  const rows = getSummary.all(); // sessions 500件

  const out = rows.map((r) => {
    const events = getEventsBySession.all(r.session_id);

    // ★ metrics.js にすべて委譲
    const m = computeMetricsFromEvents(events);

    const durationMs =
      r.started_at && r.ended_at
        ? Math.max(0, r.ended_at - r.started_at)
        : null;

    return {
      participant_id: r.participant_id,
      session_id: r.session_id,
      ui: r.ui ?? "",
      started_at: r.started_at ?? null,
      ended_at: r.ended_at ?? null,
      duration_ms: durationMs,

      // ===== 指標（CSVと完全一致）=====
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

      // ===== 補助 =====
      first_route: r.first_route ?? "",
      last_route: r.last_route ?? "",
    };
  });

  res.json(out);
});

// =====================
// CSV export（summary2 をCSVで） + フィルタ対応
// /api/admin/export.csv?exp=baseline&ui=progress みたいに絞れる
// =====================
app.get("/api/admin/export.csv", (req, res) => {
  const expFilter = String(req.query.exp ?? "").trim().toLowerCase(); // baseline/fast/slow
  const uiFilter = String(req.query.ui ?? "").trim().toLowerCase();   // progress/spinner/text...

  // route から exp/ui を推定（例: "/?exp=baseline&ui=progress"）
  function parseConditionFromRoute(route) {
    const out = { exp: "unknown", uiType: "unknown" };
    if (!route) return out;

    const s = String(route);
    const qIndex = s.indexOf("?");
    if (qIndex === -1) return out;

    const qs = s.slice(qIndex + 1);
    const sp = new URLSearchParams(qs);

    const exp = (sp.get("exp") ?? "").trim().toLowerCase();
    const ui = (sp.get("ui") ?? "").trim().toLowerCase();

    if (exp) out.exp = exp;
    if (ui) out.uiType = ui;
    if (!ui) out.uiType = "none"; // uiが無いケースを区別したい場合

    return out;
  }

  const rows = getSummary.all();

  // まず sessions それぞれを1行に整形（あなたの現状の計算を維持）
  let list = rows.map((r) => {
    const events = getEventsBySession.all(r.session_id);
    const m = computeMetricsFromEvents(events);

    const durationMs =
      r.started_at && r.ended_at ? Math.max(0, r.ended_at - r.started_at) : "";

    // exp/ui は first_route から推定（無ければ last_route）
    const condA = parseConditionFromRoute(r.first_route);
    const condB = parseConditionFromRoute(r.last_route);
    const exp = condA.exp !== "unknown" ? condA.exp : condB.exp;
    const uiType = condA.uiType !== "unknown" ? condA.uiType : condB.uiType;

    return {
      participant_id: r.participant_id,
      session_id: r.session_id,

      // ★追加：CSVで後から集計しやすいように列として持たせる
      exp: exp ?? "unknown",
      ui_type: uiType ?? "unknown",

      // 既存（互換のため残す）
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

  // ✅ ここが追加：クエリで絞り込み
  if (expFilter) {
    list = list.filter((row) => String(row.exp).toLowerCase() === expFilter);
  }
  if (uiFilter) {
    list = list.filter((row) => String(row.ui_type).toLowerCase() === uiFilter);
  }

  // ✅ 列順を固定（exp/ui_type を追加）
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
