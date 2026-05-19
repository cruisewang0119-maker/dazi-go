import type { Activity } from '@/lib/activity'
import { currentUserProfile } from '@/lib/user-profile'

export interface IcebreakerRequest {
  myInterestTags: string[]
  theirInterestTags: string[]
  activityCategory: string
  activityLocation: string
  activityVenue?: string
}

export const FALLBACK_ICEBREAKER_TOPICS = [
  '你平时在伦敦都爱去哪探店呀？',
  '这次活动你最期待吃什么？',
  '见面前要不要先对一下大概几点到？',
]

export function buildIcebreakerRequest(
  theirInterestTags: string[],
  activity: Activity | null,
): IcebreakerRequest {
  return {
    myInterestTags: currentUserProfile.interestTags,
    theirInterestTags,
    activityCategory: activity?.category ?? '社交活动',
    activityLocation: activity?.location ?? '待定地点',
    activityVenue: activity?.venueName,
  }
}

export function buildFallbackTopics(
  payload: IcebreakerRequest,
  partnerName?: string,
): string[] {
  const common = payload.myInterestTags.filter((tag) =>
    payload.theirInterestTags.some(
      (t) => t.toLowerCase() === tag.toLowerCase() || t.includes(tag) || tag.includes(t),
    ),
  )
  const name = partnerName ? partnerName.slice(0, 2) : '你'
  const place = payload.activityVenue || payload.activityLocation

  return [
    common[0]
      ? `听说你也喜欢${common[0]}，最近有看什么推荐吗？`
      : `${name}，${place}这家店你种草多久啦？`,
    `这次${payload.activityCategory}局，你最期待哪一部分？`,
    `见面前要不要先对一下时间，${payload.activityLocation}见方便吗？`,
  ]
}

export function parseIcebreakerLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.replace(/^[\d]+[.、)\]]\s*/, '').trim())
    .filter((line) => line.length > 0)
    .slice(0, 3)
}

export async function fetchIcebreakerTopics(
  payload: IcebreakerRequest,
  partnerName?: string,
  activity?: Activity | null,
): Promise<{ topics: string[]; fromFallback: boolean }> {
  const { isDemoPublishedActivity, DEMO_ICEBREAKER_TOPICS } = await import('@/lib/demo-data')
  if (isDemoPublishedActivity(activity ?? null)) {
    return { topics: [...DEMO_ICEBREAKER_TOPICS], fromFallback: false }
  }

  try {
    const res = await fetch('/api/icebreaker', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    const data = (await res.json()) as { topics?: string[]; fromFallback?: boolean }

    if (data.topics && data.topics.length >= 1) {
      const topics = data.topics.slice(0, 3)
      while (topics.length < 3) {
        topics.push(FALLBACK_ICEBREAKER_TOPICS[topics.length])
      }
      return { topics, fromFallback: !!data.fromFallback }
    }
  } catch {
    // use fallback below
  }

  return {
    topics: buildFallbackTopics(payload, partnerName),
    fromFallback: true,
  }
}
