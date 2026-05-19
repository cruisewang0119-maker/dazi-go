'use client'

import { useState } from 'react'
import { Settings, ChevronRight, Edit3, LogOut, Sparkles } from 'lucide-react'
import LetterAvatar from '@/components/ui/letter-avatar'

// Radar chart data
const radarData = {
  labels: ['辣度接受', '口味偏好', '消费水平', '社交活跃', '探店意愿', '时间规律'],
  values: [85, 70, 65, 90, 95, 75],
}

// My partners data
const myPartners = [
  { id: 1, name: '小米' },
  { id: 2, name: '阿杰' },
  { id: 3, name: '思思' },
  { id: 4, name: '大熊' },
  { id: 5, name: '静静' },
  { id: 6, name: '小王' },
]

// Recent activities
const recentActivities = [
  {
    id: 1,
    title: '云南菜探店',
    time: '上周六',
    partnerNames: ['小米', '阿杰'],
    tags: ['超开心', '会再约'],
  },
  {
    id: 2,
    title: 'Soho精酿局',
    time: '两周前',
    partnerNames: ['思思', '大熊', '静静'],
    tags: ['推荐给朋友'],
  },
  {
    id: 3,
    title: '草间弥生看展',
    time: '三周前',
    partnerNames: ['小王'],
    tags: ['超开心', '会再约'],
  },
]

// Radar chart component using SVG
function RadarChart() {
  const { labels, values } = radarData
  const size = 240
  const center = size / 2
  const radius = 90
  const angleStep = (Math.PI * 2) / labels.length

  const getPolygonPoints = (r: number) => {
    return labels
      .map((_, i) => {
        const angle = angleStep * i - Math.PI / 2
        const x = center + Math.cos(angle) * r
        const y = center + Math.sin(angle) * r
        return `${x},${y}`
      })
      .join(' ')
  }

  const getDataPoints = () => {
    return values
      .map((v, i) => {
        const angle = angleStep * i - Math.PI / 2
        const r = (v / 100) * radius
        const x = center + Math.cos(angle) * r
        const y = center + Math.sin(angle) * r
        return `${x},${y}`
      })
      .join(' ')
  }

  const getLabelPosition = (index: number) => {
    const angle = angleStep * index - Math.PI / 2
    const r = radius + 28
    const x = center + Math.cos(angle) * r
    const y = center + Math.sin(angle) * r
    return { x, y }
  }

  return (
    <svg width={size} height={size} className="mx-auto">
      <defs>
        <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6B6B" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FF8E8E" stopOpacity="0.3" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {[0.25, 0.5, 0.75, 1].map((scale, i) => (
        <polygon
          key={i}
          points={getPolygonPoints(radius * scale)}
          fill="none"
          stroke="#E5E5E5"
          strokeWidth="1"
          opacity={0.5}
        />
      ))}

      {labels.map((_, i) => {
        const angle = angleStep * i - Math.PI / 2
        const x = center + Math.cos(angle) * radius
        const y = center + Math.sin(angle) * radius
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={x}
            y2={y}
            stroke="#E5E5E5"
            strokeWidth="1"
            opacity={0.5}
          />
        )
      })}

      <polygon
        points={getDataPoints()}
        fill="url(#radarGradient)"
        stroke="#FF6B6B"
        strokeWidth="2"
        filter="url(#glow)"
      />

      {values.map((v, i) => {
        const angle = angleStep * i - Math.PI / 2
        const r = (v / 100) * radius
        const x = center + Math.cos(angle) * r
        const y = center + Math.sin(angle) * r
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="4"
            fill="#FF6B6B"
            stroke="white"
            strokeWidth="2"
          />
        )
      })}

      {labels.map((label, i) => {
        const pos = getLabelPosition(i)
        return (
          <text
            key={i}
            x={pos.x}
            y={pos.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-muted-foreground text-[10px] font-medium"
          >
            {label}
          </text>
        )
      })}
    </svg>
  )
}

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-full pb-8 overflow-y-auto">
      <div className="px-4 pt-4 pb-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-foreground">我的</h1>
          <button className="w-10 h-10 rounded-full bg-card flex items-center justify-center shadow-sm border border-border/50 hover:border-primary/50 transition-colors">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Profile Info Card */}
        <div className="bg-gradient-to-br from-card to-secondary/30 rounded-2xl p-5 border border-border/50 mb-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <div className="flex items-center gap-4 mb-4 relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-3xl font-bold text-primary-foreground shadow-lg shadow-primary/20 border-4 border-background">
              林
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-bold text-card-foreground">小林同学</h2>
                <span className="px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded-full">留学生</span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">📍 伦敦 · King&apos;s Cross</p>
              <button className="flex items-center gap-1.5 text-xs text-primary font-medium hover:underline">
                <Edit3 className="w-3.5 h-3.5" />
                编辑资料
              </button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex items-center justify-around py-3 bg-background/50 rounded-xl backdrop-blur-sm">
            <div className="text-center">
              <div className="text-xl font-bold text-primary">12</div>
              <div className="text-xs text-muted-foreground">参加活动</div>
            </div>
            <div className="w-px h-8 bg-border/50" />
            <div className="text-center">
              <div className="text-xl font-bold text-primary">8</div>
              <div className="text-xs text-muted-foreground">我的搭子</div>
            </div>
            <div className="w-px h-8 bg-border/50" />
            <div className="text-center">
              <div className="text-xl font-bold text-primary">98%</div>
              <div className="text-xs text-muted-foreground">好评率</div>
            </div>
          </div>
        </div>

        {/* Taste Radar Chart */}
        <div className="bg-card rounded-2xl p-5 border border-border/50 mb-4 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
          
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-card-foreground">你的口味图谱</h3>
              </div>
              <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                基于12次活动智能生成
              </span>
            </div>

            <div className="py-4">
              <RadarChart />
            </div>

            {/* AI Summary Card */}
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
              <div className="flex items-start gap-2">
                <span className="text-lg">💡</span>
                <div className="flex-1">
                  <p className="text-sm text-amber-900 leading-relaxed">
                    你是一个典型的「探索型食客」，偏爱有特色的小馆子，
                    喜欢在饭桌上聊科技和电影，周末晚上最活跃。
                  </p>
                  <p className="text-sm text-amber-700 mt-2 font-medium">
                    下次可以试试：越南菜 或 新疆菜
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* My Partners */}
        <div className="bg-card rounded-2xl p-5 border border-border/50 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-card-foreground">我的搭子</h3>
            <button className="text-sm text-primary font-medium flex items-center gap-1 hover:underline">
              查看全部
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          {/* Avatar Wall */}
          <div className="flex items-center gap-2">
            {myPartners.slice(0, 6).map((partner) => (
              <div
                key={partner.id}
                className="hover:scale-110 transition-transform cursor-pointer"
              >
                <LetterAvatar name={partner.name} size="lg" />
              </div>
            ))}
            {myPartners.length > 6 && (
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-sm font-medium text-muted-foreground border-2 border-background">
                +{myPartners.length - 6}
              </div>
            )}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-card rounded-2xl p-5 border border-border/50 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-card-foreground">最近活动</h3>
            <button className="text-sm text-primary font-medium flex items-center gap-1 hover:underline">
              查看全部
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-3 p-3 bg-secondary/30 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-card-foreground truncate">
                      {activity.title}
                    </span>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {activity.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Partner avatars */}
                    <div className="flex -space-x-1.5">
                      {activity.partnerNames.map((name, i) => (
                        <LetterAvatar key={i} name={name} size="xs" />
                      ))}
                    </div>
                    {/* Tags */}
                    <div className="flex gap-1">
                      {activity.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-1.5 py-0.5 text-[10px] bg-green-100 text-green-700 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground hover:text-destructive transition-colors">
          <LogOut className="w-4 h-4" />
          退出登录
        </button>
      </div>
    </div>
  )
}
