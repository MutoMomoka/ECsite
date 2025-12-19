import Database from "better-sqlite3";

export function initDb(dbFile = "./logs.sqlite") {
  const db = new Database(dbFile);

  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS sessions (
      session_id TEXT PRIMARY KEY,
      participant_id TEXT NOT NULL,
      ui TEXT,
      started_at INTEGER,
      ended_at INTEGER,
      purchase_completed INTEGER DEFAULT 0,
      click_count INTEGER DEFAULT 0,
      first_route TEXT,
      last_route TEXT
    );

    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ts INTEGER NOT NULL,
      participant_id TEXT NOT NULL,
      session_id TEXT NOT NULL,
      type TEXT NOT NULL,
      route TEXT,
      ui TEXT,
      meta TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_events_participant ON events(participant_id);
    CREATE INDEX IF NOT EXISTS idx_events_session ON events(session_id);
    CREATE INDEX IF NOT EXISTS idx_events_ts ON events(ts);
  `);

  const insertEvent = db.prepare(`
    INSERT INTO events (ts, participant_id, session_id, type, route, ui, meta)
    VALUES (@ts, @participant_id, @session_id, @type, @route, @ui, @meta)
  `);

  const upsertSession = db.prepare(`
    INSERT INTO sessions (session_id, participant_id, ui, started_at, first_route, last_route)
    VALUES (@session_id, @participant_id, @ui, @started_at, @first_route, @last_route)
    ON CONFLICT(session_id) DO UPDATE SET
      participant_id=excluded.participant_id,
      ui=COALESCE(excluded.ui, sessions.ui),
      started_at=COALESCE(sessions.started_at, excluded.started_at),
      first_route=COALESCE(sessions.first_route, excluded.first_route),
      last_route=COALESCE(excluded.last_route, sessions.last_route)
  `);

  const incClick = db.prepare(`
    UPDATE sessions
    SET click_count = click_count + 1,
        last_route = COALESCE(@route, last_route)
    WHERE session_id=@session_id
  `);

  const markPurchase = db.prepare(`
    UPDATE sessions
    SET purchase_completed=1,
        ended_at=COALESCE(@ts, ended_at),
        last_route = COALESCE(@route, last_route)
    WHERE session_id=@session_id
  `);

  const updateLastRoute = db.prepare(`
    UPDATE sessions
    SET last_route = COALESCE(@route, last_route)
    WHERE session_id=@session_id
  `);

  const setEndedAt = db.prepare(`
    UPDATE sessions
    SET ended_at=COALESCE(@ts, ended_at)
    WHERE session_id=@session_id
  `);

  const getSummary = db.prepare(`
    SELECT
      participant_id,
      session_id,
      ui,
      started_at,
      ended_at,
      purchase_completed,
      click_count,
      first_route,
      last_route,
      CASE
        WHEN purchase_completed=1 AND started_at IS NOT NULL AND ended_at IS NOT NULL
        THEN (ended_at - started_at)
        ELSE NULL
      END AS ms_to_purchase
    FROM sessions
    ORDER BY started_at DESC
    LIMIT 500
  `);

  const getEventsByParticipant = db.prepare(`
    SELECT * FROM events
    WHERE participant_id = ?
    ORDER BY ts ASC
  `);

  const getEventsBySession = db.prepare(`
    SELECT * FROM events
    WHERE session_id = ?
    ORDER BY ts ASC
  `);

  return {
    db,
    insertEvent,
    upsertSession,
    incClick,
    markPurchase,
    updateLastRoute,
    setEndedAt,
    getSummary,
    getEventsByParticipant,
    getEventsBySession
  };
}
