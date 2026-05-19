'use client'

import { useState } from 'react'
import BottomNav from '@/components/bottom-nav'
import DiscoverPage from '@/components/discover-page'
import DaziPage from '@/components/dazi-page'
import MessagesPage from '@/components/messages-page'
import ProfilePage from '@/components/profile-page'
import PublishPage from '@/components/publish-page'
import MatchResultsPage, { MatchedUser } from '@/components/match-results-page'
import ChatPage from '@/components/chat-page'
import ActivityDetailPage from '@/components/activity-detail-page'
import PageFade from '@/components/page-fade'
import type { Activity } from '@/lib/activity'
import { getInterestTagsForMatchedUser } from '@/lib/match-user'

type TabId = 'discover' | 'dazi' | 'messages' | 'profile'
type OverlayView = null | 'activity-detail' | 'match-results' | 'publish' | 'chat'
type MatchBackTarget = 'discover' | 'activity-detail' | 'publish'

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('discover')
  const [overlay, setOverlay] = useState<OverlayView>(null)
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null)
  const [chatUser, setChatUser] = useState<MatchedUser | null>(null)
  const [matchBackTarget, setMatchBackTarget] = useState<MatchBackTarget>('discover')

  const handleTabChange = (tab: string) => {
    setActiveTab(tab as TabId)
    setOverlay(null)
    setSelectedActivity(null)
    setChatUser(null)
  }

  const openActivityDetail = (activity: Activity) => {
    setSelectedActivity(activity)
    setOverlay('activity-detail')
  }

  const openMatchResults = (from: MatchBackTarget) => {
    setMatchBackTarget(from)
    setOverlay('match-results')
  }

  const handleMatchBack = () => {
    if (matchBackTarget === 'publish') {
      setOverlay('publish')
    } else if (matchBackTarget === 'activity-detail' && selectedActivity) {
      setOverlay('activity-detail')
    } else {
      setOverlay(null)
    }
  }

  const handleInterested = (activity: Activity) => {
    setSelectedActivity(activity)
    openMatchResults(overlay === 'activity-detail' ? 'activity-detail' : 'discover')
  }

  const handleStartChat = (user: MatchedUser) => {
    setChatUser(user)
    setOverlay('chat')
  }

  const handleChatBack = () => {
    setChatUser(null)
    setOverlay('match-results')
  }

  const getActivityInfo = () => {
    if (!selectedActivity) return ''
    return `${selectedActivity.time} · ${selectedActivity.category} · ${selectedActivity.location}`
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'discover':
        return (
          <DiscoverPage
            onActivityClick={openActivityDetail}
            onInterested={handleInterested}
          />
        )
      case 'dazi':
        return <DaziPage />
      case 'messages':
        return <MessagesPage />
      case 'profile':
        return <ProfilePage />
      default:
        return (
          <DiscoverPage
            onActivityClick={openActivityDetail}
            onInterested={handleInterested}
          />
        )
    }
  }

  const renderOverlay = () => {
    switch (overlay) {
      case 'activity-detail':
        if (!selectedActivity) return null
        return (
          <ActivityDetailPage
            activity={selectedActivity}
            onBack={() => {
              setOverlay(null)
              setSelectedActivity(null)
            }}
            onInterested={() => handleInterested(selectedActivity)}
          />
        )
      case 'match-results':
        return (
          <MatchResultsPage
            activity={selectedActivity}
            onBack={handleMatchBack}
            onStartChat={handleStartChat}
          />
        )
      case 'publish':
        return (
          <PublishPage
            onClose={() => setOverlay(null)}
            onPublishSuccess={(activity) => {
              setSelectedActivity(activity)
              openMatchResults('publish')
            }}
          />
        )
      case 'chat':
        if (!chatUser) return null
        return (
          <ChatPage
            user={chatUser}
            activityInfo={getActivityInfo()}
            activity={selectedActivity}
            theirInterestTags={getInterestTagsForMatchedUser(chatUser)}
            onBack={handleChatBack}
          />
        )
      default:
        return null
    }
  }

  const showHeader = overlay === null

  return (
    <div className="flex h-dvh max-h-dvh flex-col max-w-md mx-auto w-full lg:max-w-lg xl:max-w-xl relative shadow-2xl lg:my-4 lg:rounded-3xl lg:overflow-hidden lg:border lg:border-border/50 bg-background">
      {showHeader && (
        <header className="shrink-0 px-4 pt-4 pb-2 bg-background z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-sm shadow-primary/30">
              <span className="text-primary-foreground font-bold text-sm">搭</span>
            </div>
            <h1 className="text-lg font-bold text-foreground">
              搭子<span className="text-primary">GO</span>
            </h1>
          </div>
        </header>
      )}

      <main className="relative flex-1 min-h-0 overflow-hidden">
        {overlay === null ? (
          <PageFade pageKey={activeTab} className="h-full min-h-0">
            {renderTabContent()}
          </PageFade>
        ) : (
          <div className="absolute inset-0 z-40 flex flex-col bg-background overflow-hidden">
            <PageFade pageKey={overlay} className="h-full min-h-0 flex flex-col">
              {renderOverlay()}
            </PageFade>
          </div>
        )}
      </main>

      {overlay === null && (
        <BottomNav
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onPublish={() => setOverlay('publish')}
        />
      )}
    </div>
  )
}
