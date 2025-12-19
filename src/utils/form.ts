// src/utils/form.ts
export const FORM_PREFILL_BASE =
  'https://docs.google.com/forms/d/e/1FAIpQLSeGfjpHwxRM7us3BcFjWefmwuTgoQ41pHlx2G7TX-3TwqKEpA/viewform?usp=pp_url'

export const FORM_ENTRY_TOKEN = 'entry.951708791'

export function buildFormUrl(token: string) {
  const u = new URL(FORM_PREFILL_BASE)
  u.searchParams.set(FORM_ENTRY_TOKEN, token)
  return u.toString()
}
