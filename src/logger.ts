type LogType = "session_start" | "route" | "click" | "purchase_complete" | "session_end"

type LoggerConfig = {
  participantId: string
  sessionId: string
  ui: string
  serverUrl: string
}

type LogPayload = {
  ts: number
  participantId: string
  sessionId: string
  type: LogType
  route?: string
  ui?: string
  meta?: any
}

function uuid() {
  // 依存なし簡易UUID
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === "x" ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

class Logger {
  private cfg: LoggerConfig | null = null
  private queue: LogPayload[] = []
  private flushTimer: number | null = null

  configure(opts: { participantId: string; serverUrl: string; ui: string }) {
    const participantId = opts.participantId
    const ui = opts.ui
    const serverUrl = opts.serverUrl.replace(/\/$/, "")

    const sessionId = sessionStorage.getItem("session_id") ?? uuid()
    sessionStorage.setItem("session_id", sessionId)

    this.cfg = { participantId, sessionId, ui, serverUrl }
    console.log("[logger] configured", this.cfg)

  }

  private ensure() {
    if (this.cfg) return this.cfg
    const participantId = localStorage.getItem("participant_id") ?? ""
    const serverUrl = (localStorage.getItem("log_server_url") ?? "").replace(/\/$/, "")
    const ui = new URLSearchParams(location.search).get("ui") ?? "unknown"
    if (!participantId || !serverUrl) return null
    this.configure({ participantId, serverUrl, ui })
    return this.cfg
  }

  private enqueue(type: LogType, route?: string, meta?: any) {
    const cfg = this.ensure()
    if (!cfg) return

    const payload: LogPayload = {
      ts: Date.now(),
      participantId: cfg.participantId,
      sessionId: cfg.sessionId,
      type,
      route,
      ui: cfg.ui,
      meta
    }
    this.queue.push(payload)
    this.scheduleFlush()
  }

  private scheduleFlush() {
    if (this.flushTimer) return
    this.flushTimer = window.setTimeout(() => {
      this.flushTimer = null
      this.flush()
    }, 400)
  }

  flush() {
    const cfg = this.ensure()
    if (!cfg) return
    if (!this.queue.length) return

    const batch = this.queue.splice(0, this.queue.length)
    const url = `${cfg.serverUrl}/api/log`

    // まとめて送る（落ちても最小実装なので捨てる）
    // sendBeaconは配列が苦手なことがあるので1件ずつ送る
    for (const p of batch) {
      const body = JSON.stringify(p)

      if (navigator.sendBeacon) {
        const ok = navigator.sendBeacon(url, new Blob([body], { type: "application/json" }))
        if (ok) continue
      }

      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        // ページ遷移中でもなるべく送る
        keepalive: true
      }).catch(() => {})
    }
  }

  // ===== 公開API =====
  sessionStart(route: string) {
    sessionStorage.setItem("exp_started_at", String(Date.now()))
    this.enqueue("session_start", route, { openedAt: location.href })
    this.flush()
  }

  routeChange(route: string) {
    this.enqueue("route", route)
  }

  click(route: string, meta: any) {
    this.enqueue("click", route, meta)
  }

  purchaseComplete(route: string, meta?: any) {
    this.enqueue("purchase_complete", route, meta ?? {})
    this.flush()
  }

  sessionEnd(route?: string) {
    this.enqueue("session_end", route)
    this.flush()
  }

  getSessionInfo() {
    const cfg = this.ensure()
    return cfg
  }
}

export const logger = new Logger()
