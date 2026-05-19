'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Lightbulb, MessageCircle, User, Sparkles } from 'lucide-react'
import LetterAvatar from '@/components/ui/letter-avatar'
import EmptyState from '@/components/ui/empty-state'
import { Skeleton } from '@/components/ui/skeleton'
import { mockMatchResults } from '@/data/mockMatches'
import type { Activity } from '@/lib/activity'
import {
  buildMatchReasonRequest,
  fetchMatchReason,
} from '@/lib/match-reason'
import {
  DEMO_MATCH_INSIGHT,
  DEMO_MATCH_REASONS,
  isDemoPublishedActivity,
} from '@/lib/demo-data'

export interface MatchedUser {
  id: number
  userId?: string
  name: string
  city: string
  tag: string
  tagColor: string
  matchPercent: number
  isOnline: boolean
  commonPoints: string[]
  greeting: string
  interestTags?: string[]
}

interface MatchResultsPageProps {
  activity: Activity | null
  onBack: () => void
  onStartChat: (user: MatchedUser) => void
}

const matchedUsers: MatchedUser[] = mockMatchResults

function MatchReasonSkeleton() {
  return (
    <div className="space-y-2 mb-3">
      <Skeleton className="h-3.5 w-full rounded-md" />
      <Skeleton className="h-3.5 w-[92%] rounded-md" />
      <Skeleton className="h-3.5 w-[70%] rounded-md" />
    </div>
  )
}

export default function MatchResultsPage({
  activity,
  onBack,
  onStartChat,
}: MatchResultsPageProps) {
  const isDemo = isDemoPublishedActivity(activity)
  const [greetedUsers, setGreetedUsers] = useState<number[]>([])
  const [matchReasons, setMatchReasons] = useState<Record<number, string>>(() =>
    isDemo ? { ...DEMO_MATCH_REASONS } : {},
  )
  const [loadingReasons, setLoadingReasons] = useState<Record<number, boolean>>(() =>
    Object.fromEntries(matchedUsers.map((u) => [u.id, !isDemo])),
  )
  const fetchKeyRef = useRef('')

  useEffect(() => {
    const fetchKey = `${activity?.id ?? 'none'}-${matchedUsers.map((u) => u.id).join(',')}`
    if (fetchKeyRef.current === fetchKey) return
    fetchKeyRef.current = fetchKey

    if (isDemoPublishedActivity(activity)) {
      setMatchReasons({ ...DEMO_MATCH_REASONS })
      setLoadingReasons(Object.fromEntries(matchedUsers.map((u) => [u.id, false])))
      return
    }

    setMatchReasons({})
    setLoadingReasons(Object.fromEntries(matchedUsers.map((u) => [u.id, true])))

    matchedUsers.forEach((user) => {
      const payload = buildMatchReasonRequest(user, activity)

      fetchMatchReason(payload, user.id, activity).then(({ reason }) => {
        setMatchReasons((prev) => ({ ...prev, [user.id]: reason }))
        setLoadingReasons((prev) => ({ ...prev, [user.id]: false }))
      })
    })
  }, [activity])

  const handleGreet = (user: MatchedUser) => {
    if (!greetedUsers.includes(user.id)) {
      setGreetedUsers([...greetedUsers, user.id])
    }
    onStartChat(user)
  }

  const handleGreetAll = () => {
    setGreetedUsers(matchedUsers.map((u) => u.id))
  }

  const hasMatches = matchedUsers.length > 0
  const firstLoadedReason = matchedUsers.find((u) => matchReasons[u.id])

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      <header className="px-4 py-3 border-b border-border/50 bg-background">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-foreground">为你找到的搭子</h1>
            <p className="text-xs text-muted-foreground">AI 正在分析匹配理由…</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto pb-32">
        {hasMatches ? (
          <>
            <div className="p-4">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-amber-800 mb-1">AI 匹配洞察</p>
                    {isDemo || (firstLoadedReason && matchReasons[firstLoadedReason.id]) ? (
                      <p className="text-sm text-amber-700 leading-relaxed">
                        {isDemo
                          ? DEMO_MATCH_INSIGHT
                          : matchReasons[firstLoadedReason!.id]}
                      </p>
                    ) : (
                      <div className="space-y-2">
                        <Skeleton className="h-3.5 w-full rounded-md bg-amber-200/60" />
                        <Skeleton className="h-3.5 w-4/5 rounded-md bg-amber-200/60" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-4 space-y-3">
              {matchedUsers.map((user) => (
                <div
                  key={user.id}
                  className="bg-card border border-border/50 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">
                      <LetterAvatar
                        name={user.name}
                        size="xl"
                        isOnline={user.isOnline}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <span className="font-semibold text-foreground">{user.name}</span>
                        <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                          {user.city}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${user.tagColor}`}>
                          {user.tag}
                        </span>
                      </div>

                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">匹配度</span>
                          <span className="text-sm font-semibold text-primary">
                            {user.matchPercent}%
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-700"
                            style={{ width: `${user.matchPercent}%` }}
                          />
                        </div>
                      </div>

                      <div className="mb-1">
                        <p className="text-xs font-medium text-muted-foreground mb-1.5 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-primary" />
                          AI 匹配理由
                        </p>
                        {loadingReasons[user.id] ? (
                          <MatchReasonSkeleton />
                        ) : (
                          <p className="text-sm text-foreground/90 leading-relaxed mb-3">
                            {matchReasons[user.id]}
                          </p>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleGreet(user)}
                          disabled={greetedUsers.includes(user.id)}
                          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
                            greetedUsers.includes(user.id)
                              ? 'bg-green-100 text-green-700 cursor-default'
                              : 'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] shadow-sm shadow-primary/30'
                          }`}
                        >
                          <MessageCircle className="w-4 h-4" />
                          {greetedUsers.includes(user.id) ? '已发送' : '打招呼'}
                        </button>
                        <button
                          type="button"
                          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-border/50 bg-muted/30 text-muted-foreground text-sm font-medium hover:border-primary/50 hover:text-foreground transition-all"
                        >
                          <User className="w-4 h-4" />
                          查看主页
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <EmptyState type="match" />
        )}
      </div>

      {hasMatches && (
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border/50 max-w-md mx-auto lg:max-w-lg xl:max-w-xl">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3 justify-center">
              <Sparkles className="w-4 h-4 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">
                AI 已生成专属匹配理由，点击打招呼即可开聊
              </p>
            </div>

            <button
              type="button"
              onClick={handleGreetAll}
              disabled={greetedUsers.length === matchedUsers.length}
              className={`w-full py-4 font-semibold text-base rounded-2xl shadow-lg transition-all ${
                greetedUsers.length === matchedUsers.length
                  ? 'bg-green-100 text-green-700 shadow-green-100/30 cursor-default'
                  : 'bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-primary/30 hover:shadow-primary/50 active:scale-[0.98]'
              }`}
            >
              {greetedUsers.length === matchedUsers.length
                ? '已向所有人打招呼'
                : '一键给所有人打招呼'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
