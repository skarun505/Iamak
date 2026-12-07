export interface Stat {
  id: string
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  label: string
}

export const STATS: Stat[] = [
  { id: 'years', value: 5, suffix: '+', label: 'Years in performance marketing' },
  { id: 'brands', value: 56, suffix: '+', label: 'Brands scaled' },
  { id: 'industries', value: 22, suffix: '+', label: 'Industries' },
  { id: 'spend', value: 10.4, prefix: '₹', suffix: 'Cr+', decimals: 1, label: 'Ad spend managed' },
  { id: 'cpl', value: 60, suffix: '%', label: 'Average CPL reduction' },
  { id: 'countries', value: 10, suffix: '+', label: 'Countries' },
]

export function getStats(ids: string[]): Stat[] {
  return ids
    .map((id) => STATS.find((s) => s.id === id))
    .filter((s): s is Stat => Boolean(s))
}
