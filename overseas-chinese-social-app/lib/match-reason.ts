import type { Activity } from '@/lib/activity'
import type { MatchedUser } from '@/components/match-results-page'
import { currentUserProfile } from '@/lib/user-profile'
import { getInterestTagsForMatchedUser } from '@/lib/match-user'
import { mockUsers } from '@/data/mockUsers'

export interface MatchReasonRequest {
  myName: string
  myTag: string
  myInterestTags: string[]
  myTasteTags: string[]
  myCity: string
  theirName: string
  theirTag: string
  theirCity: string
  theirInterestTags: string[]
  theirCommonPoints: string[]
  activityCategory: string
  activityLocation: string
  activityTime: string
  activityTitle?: string
  activityVenue?: string
}

export function buildMatchReasonRequest(
  user: MatchedUser,
  activity: Activity | null,
): MatchReasonRequest {
  const theirUser = user.userId ? mockUsers.find((u) => u.id === user.userId) : undefined

  return {
    myName: currentUserProfile.name,
    myTag: currentUserProfile.tag,
    myInterestTags: currentUserProfile.interestTags,
    myTasteTags: currentUserProfile.tasteTags,
    myCity: currentUserProfile.city,
    theirName: user.name,
    theirTag: user.tag,
    theirCity: user.city,
    theirInterestTags: getInterestTagsForMatchedUser(user),
    theirCommonPoints: user.commonPoints,
    activityCategory: activity?.category ?? '搭子活动',
    activityLocation: activity?.location ?? user.city,
    activityTime: activity?.time ?? '时间待定',
    activityTitle: activity?.title,
    activityVenue: activity?.venueName,
  }
}

export function buildFallbackMatchReason(
  payload: MatchReasonRequest,
): string {
  const point1 = payload.theirCommonPoints[0] ?? '兴趣相投'
  const point2 = payload.theirCommonPoints[1] ?? '时间合适'
  const place = payload.activityVenue || payload.activityLocation
  return `${payload.theirName}和你${point1}，而且${point2}，挺合适一起的。不如约个${payload.activityTime}，在${place}见一面？`
}

export async function fetchMatchReason(
  payload: MatchReasonRequest,
  matchedUserId?: number,
  activity?: import('@/lib/activity').Activity | null,
): Promise<{ reason: string; fromFallback: boolean }> {
  const { isDemoPublishedActivity, getDemoMatchReason } = await import('@/lib/demo-data')
  if (isDemoPublishedActivity(activity ?? null) && matchedUserId) {
    const demoReason = getDemoMatchReason(matchedUserId)
    if (demoReason) {
      return { reason: demoReason, fromFallback: false }
    }
  }

  try {
    const res = await fetch('/api/match-reason', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    const data = (await res.json()) as { reason?: string; fromFallback?: boolean }

    if (data.reason?.trim()) {
      return { reason: data.reason.trim(), fromFallback: !!data.fromFallback }
    }
  } catch {
    // fallback below
  }

  return {
    reason: buildFallbackMatchReason(payload),
    fromFallback: true,
  }
}
