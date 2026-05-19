import { mockUsers } from '@/data/mockUsers'
import type { MatchedUser } from '@/components/match-results-page'

export function getInterestTagsForMatchedUser(user: MatchedUser): string[] {
  const extended = user as MatchedUser & { userId?: string }
  if (extended.userId) {
    const found = mockUsers.find((u) => u.id === extended.userId)
    if (found?.interestTags?.length) return found.interestTags
  }
  return user.commonPoints.slice(0, 3)
}
