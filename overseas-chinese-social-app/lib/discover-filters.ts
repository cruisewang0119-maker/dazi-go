import type { Activity } from '@/lib/activity'

export type FilterTime = 'today' | 'tomorrow' | 'weekend'
export type FilterBudget = 'low' | 'mid' | 'high'
export type FilterPeople = '1' | '2' | '3plus'

export interface PanelFilters {
  city: string | null
  time: FilterTime | null
  people: FilterPeople | null
  budget: FilterBudget | null
}

export const CITIES = ['伦敦', '纽约', '悉尼', '多伦多', '新加坡'] as const
export const TIME_OPTIONS: { id: FilterTime; label: string }[] = [
  { id: 'today', label: '今天' },
  { id: 'tomorrow', label: '明天' },
  { id: 'weekend', label: '本周末' },
]
export const PEOPLE_OPTIONS: { id: FilterPeople; label: string }[] = [
  { id: '1', label: '1人' },
  { id: '2', label: '2人' },
  { id: '3plus', label: '3人以上' },
]
export const BUDGET_OPTIONS: { id: FilterBudget; label: string }[] = [
  { id: 'low', label: '£20以下' },
  { id: 'mid', label: '£20-50' },
  { id: 'high', label: '£50+' },
]

export const EMPTY_PANEL_FILTERS: PanelFilters = {
  city: null,
  time: null,
  people: null,
  budget: null,
}

export function matchesPanelFilters(activity: Activity, filters: PanelFilters): boolean {
  if (filters.city && activity.city !== filters.city) return false
  if (filters.time && activity.filterTime !== filters.time) return false
  if (filters.people === '1' && activity.spotsLeft !== 1) return false
  if (filters.people === '2' && activity.spotsLeft !== 2) return false
  if (filters.people === '3plus' && activity.spotsLeft < 3) return false
  if (filters.budget && activity.filterBudget !== filters.budget) return false
  return true
}

export function matchesSearch(activity: Activity, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const allTags = [...activity.tasteTags, ...activity.interestTags]
  return (
    activity.title.toLowerCase().includes(q) ||
    allTags.some((tag) => tag.toLowerCase().includes(q))
  )
}

export function hasActivePanelFilters(filters: PanelFilters): boolean {
  return !!(filters.city || filters.time || filters.people || filters.budget)
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function splitByHighlight(text: string, query: string): { text: string; highlight: boolean }[] {
  const q = query.trim()
  if (!q) return [{ text, highlight: false }]
  const regex = new RegExp(`(${escapeRegExp(q)})`, 'gi')
  const parts = text.split(regex).filter(Boolean)
  return parts.map((part) => ({
    text: part,
    highlight: part.toLowerCase() === q.toLowerCase(),
  }))
}
