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

  const showHeader = overlay === null

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto lg:max-w-lg xl:max-w-xl relative shadow-2xl lg:my-4 lg:rounded-3xl lg:overflow-hidden lg:border lg:border-border/50">
      {showHeader && (
        <header className="px-4 pt-4 pb-2 bg-background">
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

      <main className="flex-1 overflow-hidden relative">
        {overlay === null && (
          <PageFade pageKey={activeTab}>{renderTabContent()}</PageFade>
        )}

        {overlay === 'activity-detail' && selectedActivity && (
          <PageFade pageKey="activity-detail">
            <ActivityDetailPage
              activity={selectedActivity}
              onBack={() => {
                setOverlay(null)
                setSelectedActivity(null)
              }}
              onInterested={() => handleInterested(selectedActivity)}
            />
          </PageFade>
        )}

        {overlay === 'match-results' && (
          <PageFade pageKey="match-results">
            <MatchResultsPage
              activity={selectedActivity}
              onBack={handleMatchBack}
              onStartChat={handleStartChat}
            />
          </PageFade>
        )}

        {overlay === 'publish' && (
          <PageFade pageKey="publish">
            <PublishPage
              onClose={() => setOverlay(null)}
              onPublishSuccess={(activity) => {
                setSelectedActivity(activity)
                openMatchResults('publish')
              }}
            />
          </PageFade>
        )}

        {overlay === 'chat' && chatUser && (
          <PageFade pageKey={`chat-${chatUser.id}`}>
            <ChatPage
              user={chatUser}
              activityInfo={getActivityInfo()}
              activity={selectedActivity}
              theirInterestTags={getInterestTagsForMatchedUser(chatUser)}
              onBack={handleChatBack}
            />
          </PageFade>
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
