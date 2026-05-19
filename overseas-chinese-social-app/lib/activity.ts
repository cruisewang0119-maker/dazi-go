import { mockActivities } from '@/data/mockActivities'

export type ActivityUserTag =
  | '留学生'
  | 'IT外派'
  | '金融'
  | '医疗'
  | '新移民'
  | '工作党'
  | '外派'
  | '陪读妈妈'

export type FilterTime = 'today' | 'tomorrow' | 'weekend'
export type FilterBudget = 'low' | 'mid' | 'high'

export interface Activity {
  id: string
  user: { name: string; tag: ActivityUserTag }
  title: string
  description?: string
  time: string
  location: string
  venueName?: string
  address?: string
  spotsLeft: number
  tasteTags: string[]
  interestTags: string[]
  city: string
  category: string
  filterTime: FilterTime
  filterBudget: FilterBudget
}

export { mockActivities }
