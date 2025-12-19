// src/utils/publicPath.ts
export const publicPath = (path: string) => {
  // Vite の base（/ じゃない配布でも壊れない）
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\//, '')}`
}
