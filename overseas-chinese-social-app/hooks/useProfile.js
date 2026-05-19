'use client'

import { currentUserProfile } from '@/lib/user-profile'

/**
 * 用户画像 Hook
 * @returns {{ profile: typeof currentUserProfile }}
 */
export function useProfile() {
  return { profile: currentUserProfile }
}

export default useProfile
