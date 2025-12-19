// src/data/brands.ts

export type Brand = {
  id: string      // URL 用（例: "global-work"）
  name: string    // 表示名
}

// 必要に応じて追加・修正してください
export const brands: Brand[] = [
  { id: 'global-work', name: 'GLOBAL WORK' },
  { id: 'lowrys-farm', name: 'LOWRYS FARM' },
  { id: 'niko-and', name: 'niko and ...' },
  { id: 'studio-clip', name: 'studio CLIP' },
  { id: 'pageboy', name: 'PAGEBOY' },
  { id: 'heather', name: 'Heather' },
  { id: 'repipi', name: 'repipi armario' },
  { id: 'nike', name: 'NIKE' },
  { id: 'others', name: 'OTHER BRAND' },
]
