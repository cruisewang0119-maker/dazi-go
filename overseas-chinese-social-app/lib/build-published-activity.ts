import type { Activity, FilterBudget, FilterTime } from '@/lib/activity'
import { currentUserProfile } from '@/lib/user-profile'

const TYPE_MAP: Record<string, string> = {
  eat: '吃饭',
  drink: '喝酒',
  coffee: '咖啡',
  exhibition: '看展',
  ktv: 'KTV',
  other: '其他',
}

const DATE_MAP: Record<string, string> = {
  today: '今天',
  tomorrow: '明天',
  weekend: '本周末',
}

const SLOT_MAP: Record<string, string> = {
  lunch: '午餐时段',
  afternoon: '下午',
  dinner: '晚餐时段',
  night: '晚上',
}

const BUDGET_MAP: Record<string, string> = {
  low: '£20以下',
  mid: '£20-50',
  high: '£50+',
}

interface PublishFormData {
  description: string
  selectedType: string
  selectedDate: string
  selectedTimeSlot: string | null
  location: string
  peopleCount: number
  selectedBudget: string | null
  selectedAtmosphere: string[]
}

export function buildPublishedActivity(form: PublishFormData): Activity {
  const timeSlot = form.selectedTimeSlot ? SLOT_MAP[form.selectedTimeSlot] : ''
  const time = [DATE_MAP[form.selectedDate], timeSlot].filter(Boolean).join(' ')

  const tasteTags = [
    ...(form.selectedBudget ? [BUDGET_MAP[form.selectedBudget]] : []),
    ...form.selectedAtmosphere,
  ]

  const isYunnanDemo = /云南菜/.test(form.description)
  const title = isYunnanDemo
    ? '伦敦云南菜探店，科技电影搭子'
    : form.description

  return {
    id: `published-${Date.now()}`,
    user: { name: currentUserProfile.name, tag: currentUserProfile.tag },
    title,
    description: form.description,
    time: time || '本周末 晚餐时段',
    location: form.location,
    venueName: isYunnanDemo ? 'Dian Kitchen 滇厨' : undefined,
    address: isYunnanDemo ? '45 Redchurch St, London E2 7DJ' : undefined,
    spotsLeft: form.peopleCount,
    tasteTags,
    interestTags: [...currentUserProfile.interestTags],
    city: currentUserProfile.city,
    category: TYPE_MAP[form.selectedType] ?? '其他',
    filterTime: form.selectedDate as FilterTime,
    filterBudget: (form.selectedBudget ?? 'mid') as FilterBudget,
  }
}
