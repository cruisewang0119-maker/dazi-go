'use client'

import { Search, Users, MessageCircle, Sparkles } from 'lucide-react'

interface EmptyStateProps {
  type: 'match' | 'search' | 'messages' | 'dazi'
  title?: string
  description?: string
}

const emptyStateConfig = {
  match: {
    icon: Sparkles,
    title: 'AI正在帮你寻找搭子',
    description: '稍等～马上就有志同道合的小伙伴出现',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  search: {
    icon: Search,
    title: '没有找到相关活动',
    description: '换个关键词试试，或者发起一个新活动吧',
    color: 'text-muted-foreground',
    bgColor: 'bg-muted',
  },
  messages: {
    icon: MessageCircle,
    title: '暂无消息',
    description: '去发现页找个搭子聊聊吧～',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  dazi: {
    icon: Users,
    title: '还没有搭子',
    description: '发起活动或参与别人的活动，认识新朋友吧',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
}

export default function EmptyState({ type, title, description }: EmptyStateProps) {
  const config = emptyStateConfig[type]
  const Icon = config.icon

  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      {/* Animated illustration */}
      <div className={`relative w-24 h-24 ${config.bgColor} rounded-full flex items-center justify-center mb-6`}>
        <Icon className={`w-12 h-12 ${config.color}`} />
        {/* Pulse animation rings */}
        <div className={`absolute inset-0 ${config.bgColor} rounded-full animate-ping opacity-30`} />
        <div className={`absolute inset-[-8px] border-2 border-dashed ${config.color.replace('text-', 'border-')} rounded-full animate-[spin_10s_linear_infinite] opacity-30`} />
      </div>
      
      <h3 className="text-lg font-semibold text-foreground mb-2">
        {title || config.title}
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
        {description || config.description}
      </p>
      
      {/* Loading dots for match type */}
      {type === 'match' && (
        <div className="flex gap-1 mt-4">
          {[0, 1, 2].map(i => (
            <div 
              key={i}
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
