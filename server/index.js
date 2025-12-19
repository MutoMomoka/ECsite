import express from "express";
import cors from "cors";
import { initDb } from "./db.js";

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
// Listen
// =====================
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Log server running on http://localhost:${PORT}`);
  console.log(`Admin: http://localhost:${PORT}/admin`);
});
