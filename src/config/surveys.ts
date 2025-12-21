// src/config/surveys.ts
export type StudyKey = 'exp1' | 'exp2'

// exp1: baseline / fast / slow
export type Exp1Token = 'baseline' | 'fast' | 'slow'

// exp2: progress / progress-text / spinner / text
export type Exp2Token = 'progress' | 'progress-text' | 'spinner' | 'text'

export const SURVEYS: Record<
  StudyKey,
  {
    byToken: Record<string, string> // token -> google form url
    final: string
  }
> = {
  exp1: {
    byToken: {
      baseline:
        'https://docs.google.com/forms/d/e/1FAIpQLSdAnLouNH99P1grrPWBdFU2gSCK_j1M_hqtUlDCCrOA43_m4A/viewform?usp=pp_url&entry.566254605=test',
      fast:
        'https://docs.google.com/forms/d/e/1FAIpQLSfDLVK_9dj5ifiruAjnYBdmM1qmWSQvPpP741DYW2aX5WSlSg/viewform?usp=pp_url&entry.131968311=test',
      slow:
        'https://docs.google.com/forms/d/e/1FAIpQLSdIbn8WZ2bmRZbt1_o0vXoRLwa49loL6XFNxX5IUggyM8yMtg/viewform?usp=pp_url&entry.1451090771=test',
    },

    // ✅ 実験1 Final（あなたが作り替えた entry に更新）
    final:
      'https://docs.google.com/forms/d/e/1FAIpQLSdcFK1OdLMhHglRgI0RO4kjo7LAvBEuE6WftoR88YNAtdM4aQ/viewform?usp=pp_url&entry.1439653263=test',
  },

  exp2: {
    // ✅ 実験2の順番：1)progress 2)progress-text 3)spinner 4)text
    byToken: {
      progress:
        'https://docs.google.com/forms/d/e/1FAIpQLSdx96Fxms9-toNBtZwUeIwiJqKiKbMMLGxhi33juPjEn5KAAQ/viewform?usp=pp_url&entry.957653087=test',
      'progress-text':
        'https://docs.google.com/forms/d/e/1FAIpQLScd6ZPnJDu0u1helctRlip3S6Mbojhb7A8D6r_bPWhtToU9Gg/viewform?usp=pp_url&entry.475669768=test',
      spinner:
        'https://docs.google.com/forms/d/e/1FAIpQLSeGfjpHwxRM7us3BcFjWefmwuTgoQ41pHlx2G7TX-3TwqKEpA/viewform?usp=pp_url&entry.951708791=test',
      text:
        'https://docs.google.com/forms/d/e/1FAIpQLSccXdlqwI_sSgbLAwOhHUlh0eiarOHyMAYrxv5sAyYV37HSig/viewform?usp=pp_url&entry.1037617075=test',
    },

    // ✅ 実験2 Final（あなたが作り替えた entry に更新）
    final:
      'https://docs.google.com/forms/d/e/1FAIpQLSdGsVNXKxqiPwi3zxTV4uDAcSkjbMdn7hrM-wekwUnQI5EjNQ/viewform?usp=pp_url&entry.906862625=test',
  },
}
