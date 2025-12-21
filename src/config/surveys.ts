// src/config/surveys.ts
export type StudyKey = 'exp1' | 'exp2'

export const SURVEYS: Record<
  StudyKey,
  {
    rounds: string[] // Round1..N
    final: string
  }
> = {
  exp1: {
    rounds: [
      'https://docs.google.com/forms/d/e/1FAIpQLSdAnLouNH99P1grrPWBdFU2gSCK_j1M_hqtUlDCCrOA43_m4A/viewform?usp=pp_url&entry.566254605=test',
      'https://docs.google.com/forms/d/e/1FAIpQLSfDLVK_9dj5ifiruAjnYBdmM1qmWSQvPpP741DYW2aX5WSlSg/viewform?usp=pp_url&entry.131968311=test',
      'https://docs.google.com/forms/d/e/1FAIpQLSdIbn8WZ2bmRZbt1_o0vXoRLwa49loL6XFNxX5IUggyM8yMtg/viewform?usp=pp_url&entry.1451090771=test',
    ],
    final:
      'https://docs.google.com/forms/d/e/1FAIpQLSdcFK1OdLMhHglRgI0RO4kjo7LAvBEuE6WftoR88YNAtdM4aQ/viewform?usp=pp_url&entry.1370313605=test',
  },
  exp2: {
    rounds: [
      'https://docs.google.com/forms/d/e/1FAIpQLSeGfjpHwxRM7us3BcFjWefmwuTgoQ41pHlx2G7TX-3TwqKEpA/viewform?usp=pp_url&entry.951708791=test',
      'https://docs.google.com/forms/d/e/1FAIpQLSdx96Fxms9-toNBtZwUeIwiJqKiKbMMLGxhi33juPjEn5KAAQ/viewform?usp=pp_url&entry.957653087=test',
      'https://docs.google.com/forms/d/e/1FAIpQLSccXdlqwI_sSgbLAwOhHUlh0eiarOHyMAYrxv5sAyYV37HSig/viewform?usp=pp_url&entry.1037617075=test',
      'https://docs.google.com/forms/d/e/1FAIpQLScd6ZPnJDu0u1helctRlip3S6Mbojhb7A8D6r_bPWhtToU9Gg/viewform?usp=pp_url&entry.475669768=test',
    ],
    final:
      'https://docs.google.com/forms/d/e/1FAIpQLSdGsVNXKxqiPwi3zxTV4uDAcSkjbMdn7hrM-wekwUnQI5EjNQ/viewform?usp=pp_url&entry.1344930865=test',
  },
}
