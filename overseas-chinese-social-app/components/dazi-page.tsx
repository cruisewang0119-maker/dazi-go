'use client'

import { Users, Heart, Sparkles, UserPlus, Calendar } from 'lucide-react'
import LetterAvatar from '@/components/ui/letter-avatar'
import EmptyState from '@/components/ui/empty-state'

// Mock data for partners with interest
const pendingMatches = [
  { id: 1, name: '小雨', city: '伦敦', activity: '想一起去吃云南菜', time: '2小时前' },
  { id: 2, name: 'David陈', city: '伦敦', activity: '约火锅局', time: '3小时前' },
  { id: 3, name: 'Chloe林', city: '伦敦', activity: '一起看展', time: '昨天' },
]

// Mock matched partners
const matchedPartners = [
  { id: 1, name: '小米', activitiesTogether: 3, lastActivity: '云南菜探店' },
  { id: 2, name: '阿杰', activitiesTogether: 2, lastActivity: 'Soho精酿局' },
]

export default function DaziPage() {
  const hasPartners = matchedPartners.length > 0

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-4 pt-4 pb-6">
        <h1 className="text-xl font-bold text-foreground mb-6">我的搭子</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-card rounded-2xl p-4 border border-border/50">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">{matchedPartners.length}</div>
                <div className="text-xs text-muted-foreground">已配对搭子</div>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border/50">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-600">{pendingMatches.length}</div>
                <div className="text-xs text-muted-foreground">待回应</div>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Matches Section */}
        {pendingMatches.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-amber-600" />
              有人对你感兴趣
            </h2>
            <div className="space-y-2">
              {pendingMatches.map((match) => (
                <div 
                  key={match.id}
                  className="flex items-center gap-3 p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-100"
                >
                  <LetterAvatar name={match.name} size="lg" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-medium text-foreground">{match.name}</span>
                      <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                        {match.city}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{match.activity}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs text-muted-foreground">{match.time}</span>
                    <button className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-medium rounded-full hover:bg-primary/90 transition-colors">
                      查看
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Matched Partners Section */}
        <div>
          <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            我的搭子
          </h2>
          
          {hasPartners ? (
            <div className="space-y-2">
              {matchedPartners.map((partner) => (
                <div 
                  key={partner.id}
                  className="flex items-center gap-3 p-4 bg-card rounded-2xl border border-border/50 hover:border-primary/30 transition-colors cursor-pointer"
                >
                  <LetterAvatar name={partner.name} size="lg" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-foreground">{partner.name}</span>
                      <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                        搭子
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>一起去过{partner.activitiesTogether}次</span>
                      <span>·</span>
                      <span className="truncate">{partner.lastActivity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState type="dazi" />
          )}
        </div>
      </div>
    </div>
  )
}
