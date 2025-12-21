// src/utils/openSurvey.ts
export function openInNewTab(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

/**
 * GoogleフォームURLのクエリのうち、
 * value が "test" のものを participant_id に差し替える
 */
export function injectPidToGoogleForm(url: string, pid: string) {
  try {
    const u = new URL(url)
    for (const [k, v] of Array.from(u.searchParams.entries())) {
      if (v === 'test') u.searchParams.set(k, pid)
    }
    return u.toString()
  } catch {
    return url
  }
}
