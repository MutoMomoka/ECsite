export function getOrCreatePid() {
  const key = "participant_id"
  const existing = localStorage.getItem(key)
  if (existing) return existing

  const pid = crypto.randomUUID()
  localStorage.setItem(key, pid)
  return pid
}
