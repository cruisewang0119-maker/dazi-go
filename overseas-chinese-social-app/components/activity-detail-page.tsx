'use client'

import { ArrowLeft, MapPin, Clock, Users } from 'lucide-react'
import type { Activity } from '@/lib/activity'
import LetterAvatar from '@/components/ui/letter-avatar'

interface ActivityDetailPageProps {
  activity: Activity
  onBack: () => void
  onInterested: () => void
}

const categoryColors: Record<string, string> = {
  吃饭: 'bg-primary',
  喝酒: 'bg-violet-500',
  咖啡: 'bg-amber-600',
  看展: 'bg-blue-500',
  KTV: 'bg-pink-500',
  其他: 'bg-slate-400',
}

function getTagColor(tag: string) {
  switch (tag) {
    case '留学生':
      return 'bg-blue-100 text-blue-700'
    case '新移民':
      return 'bg-green-100 text-green-700'
    case '外派':
    case 'IT外派':
      return 'bg-purple-100 text-purple-700'
    case '工作党':
      return 'bg-orange-100 text-orange-700'
    case '金融':
      return 'bg-amber-100 text-amber-700'
    case '医疗':
      return 'bg-rose-100 text-rose-700'
    case '陪读妈妈':
      return 'bg-pink-100 text-pink-700'
    default:
      return 'bg-muted text-muted-foreground'
  }
}

export default function ActivityDetailPage({
  activity,
  onBack,
  onInterested,
}: ActivityDetailPageProps) {
  const categoryColor = categoryColors[activity.category] || 'bg-slate-400'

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
          <h1 className="text-lg font-semibold text-foreground">活动详情</h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto pb-28">
        <div className={`h-1 ${categoryColor}`} />

        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <LetterAvatar name={activity.user.name} size="lg" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">{activity.user.name}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${getTagColor(activity.user.tag)}`}
                >
                  {activity.user.tag}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-0.5">{activity.city}</p>
            </div>
          </div>

          <h2 className="text-xl font-bold text-foreground mb-3 leading-snug">
            {activity.title}
          </h2>

          {activity.description && (
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {activity.description}
            </p>
          )}

          <div className="space-y-3 mb-5">
            <div className="flex items-start gap-3 text-sm">
              <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <span className="text-foreground">{activity.time}</span>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                {activity.venueName && (
                  <p className="font-medium text-foreground">{activity.venueName}</p>
                )}
                <p className="text-muted-foreground">
                  {activity.address || `${activity.location} · ${activity.city}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Users className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-primary font-medium">还差 {activity.spotsLeft} 人</span>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">口味标签</p>
            <div className="flex flex-wrap gap-1.5">
              {activity.tasteTags.map((tag, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">兴趣标签</p>
            <div className="flex flex-wrap gap-1.5">
              {activity.interestTags.map((tag, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border/50 max-w-md mx-auto lg:max-w-lg xl:max-w-xl">
        <button
          onClick={onInterested}
          className="w-full py-4 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground font-semibold text-base rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/50 active:scale-[0.98] transition-all"
        >
          感兴趣，让 AI 帮我匹配
        </button>
      </div>
    </div>
  )
}
