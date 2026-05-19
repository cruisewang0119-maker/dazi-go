'use client'

import { MessageCircle, Bell, Check, CheckCheck } from 'lucide-react'
import LetterAvatar from '@/components/ui/letter-avatar'
import EmptyState from '@/components/ui/empty-state'

const mockMessages = [
  { 
    id: 1, 
    name: '小雨', 
    message: '周六见！我已经订好位置啦', 
    time: '刚刚', 
    unread: true,
    isOnline: true,
  },
  { 
    id: 2, 
    name: 'David陈', 
    message: '好的，那我们6点在地铁站碰面', 
    time: '2小时前', 
    unread: true,
    isOnline: true,
  },
  { 
    id: 3, 
    name: 'Chloe林', 
    message: '上次的云南菜真的太好吃了，下次再约！', 
    time: '昨天', 
    unread: false,
    isOnline: false,
  },
  { 
    id: 4, 
    name: '系统通知', 
    message: '有3位新搭子对你感兴趣，快去看看吧～', 
    time: '昨天', 
    unread: false,
    isSystem: true,
  },
  { 
    id: 5, 
    name: '阿杰', 
    message: '周末有空吗？新发现一家不错的精酿店', 
    time: '2天前', 
    unread: false,
    isOnline: false,
  },
]

export default function MessagesPage() {
  const hasMessages = mockMessages.length > 0
  const unreadCount = mockMessages.filter(m => m.unread).length

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-foreground">消息</h1>
          {unreadCount > 0 && (
            <span className="px-2.5 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
              {unreadCount}条未读
            </span>
          )}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {hasMessages ? (
          <div className="flex flex-col gap-2">
            {mockMessages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex items-center gap-3 p-4 rounded-2xl border transition-all cursor-pointer ${
                  msg.unread 
                    ? 'bg-primary/5 border-primary/20 hover:bg-primary/10' 
                    : 'bg-card border-border/50 hover:bg-secondary/50'
                }`}
              >
                {/* Avatar */}
                <div className="relative">
                  {msg.isSystem ? (
                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                      <Bell className="w-6 h-6 text-amber-600" />
                    </div>
                  ) : (
                    <LetterAvatar 
                      name={msg.name} 
                      size="lg" 
                      isOnline={msg.isOnline}
                    />
                  )}
                  {msg.unread && !msg.isSystem && (
                    <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-primary rounded-full border-2 border-background" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-medium ${msg.unread ? 'text-foreground' : 'text-card-foreground'}`}>
                      {msg.name}
                    </span>
                    <span className="text-xs text-muted-foreground">{msg.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {!msg.isSystem && !msg.unread && (
                      <CheckCheck className="w-4 h-4 text-primary flex-shrink-0" />
                    )}
                    <p className={`text-sm truncate ${msg.unread ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                      {msg.message}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState type="messages" />
        )}
      </div>
    </div>
  )
}
