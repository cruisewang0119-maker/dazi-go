import type { Activity } from '@/lib/activity'
import type { PublishAssistResult } from '@/lib/publish-assist'
import { mapPublishAssistToForm } from '@/lib/publish-assist'

/** Demo 发布页输入文案（可复制粘贴） */
export const DEMO_PUBLISH_INPUT =
  '想找人一起去试伦敦新开的云南菜，喜欢聊科技或电影的优先'

export function normalizeDemoText(text: string): string {
  return text.replace(/\s/g, '').toLowerCase()
}

export function isDemoPublishText(text: string): boolean {
  const n = normalizeDemoText(text)
  return (
    n.includes('伦敦') &&
    n.includes('云南菜') &&
    (n.includes('科技') || n.includes('电影'))
  )
}

const DEMO_PUBLISH_RESULT: PublishAssistResult = {
  activityType: '吃饭',
  timePreference: '本周末',
  location: '伦敦 Shoreditch',
  budget: '中',
  vibeTag: '深度交流型',
  title: '伦敦云南菜探店，科技电影搭子',
}

export function getDemoPublishAssistForm() {
  return mapPublishAssistToForm(DEMO_PUBLISH_RESULT)
}

/** 匹配结果页：每位候选人的 AI 匹配理由（Demo 预置，无需等 API） */
export const DEMO_MATCH_REASONS: Record<number, string> = {
  1: '她也是留学生，同样种草滇厨云南菜，而且都不吃香菜。你们都喜欢聊科技和电影，周六晚上都有空，约 Shoreditch 见一面？',
  2: '他在 Canary Wharf 做 IT，和你一样爱聊 AI 和创业。本周末想放松探店，口味预算也接近，一起吃云南菜很合适。',
  3: '她刚搬来伦敦，同样爱看电影和探店。你们周五晚上都有空，口味也接近，一起去 Shoreditch 试试滇厨？',
}

export const DEMO_MATCH_INSIGHT =
  '这三位搭子都在伦敦，口味和时间跟你很合拍，尤其林小鱼也想试同一家云南菜。'

/** 与林小鱼聊天时的破冰话题 */
export const DEMO_ICEBREAKER_TOPICS = [
  '你也种草滇厨很久了？最想试哪道菜呀',
  '平时在伦敦有常去的探店清单吗',
  '周六晚上你一般几点比较方便',
]

export const DEMO_CHAT_GREETING =
  '嗨！看到你也想去试滇厨～我是小林，在伦敦读研，平时爱聊 AI 和独立电影，这周六晚上方便一起吗？'

export function isDemoPublishedActivity(activity: Activity | null): boolean {
  if (!activity) return false
  const title = activity.title ?? ''
  const desc = activity.description ?? ''
  return (
    title.includes('云南菜') ||
    desc.includes('云南菜') ||
    isDemoPublishText(title + desc)
  )
}

export function getDemoMatchReason(userId: number): string | undefined {
  return DEMO_MATCH_REASONS[userId]
}

/** 发现页 Feed：伦敦活动优先展示 */
export function sortActivitiesForDemo<T extends { city: string; id: string }>(
  activities: T[],
): T[] {
  return [...activities].sort((a, b) => {
    if (a.city === '伦敦' && b.city !== '伦敦') return -1
    if (b.city === '伦敦' && a.city !== '伦敦') return 1
    if (a.id === 'a1') return -1
    if (b.id === 'a1') return 1
    return 0
  })
}
