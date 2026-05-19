'use client'

import { Users, MessageCircle, User, Compass, Plus } from 'lucide-react'

interface BottomNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
  onPublish: () => void
}

const leftTabs = [
  { id: 'discover', label: '发现', icon: Compass },
  { id: 'dazi', label: '搭子', icon: Users },
]

const rightTabs = [
  { id: 'messages', label: '消息', icon: MessageCircle },
  { id: 'profile', label: '我的', icon: User },
]

export default function BottomNav({ activeTab, onTabChange, onPublish }: BottomNavProps) {
  const renderTab = ({ id, label, icon: Icon }: { id: string; label: string; icon: typeof Compass }) => {
    const isActive = activeTab === id
    return (
      <button
        key={id}
        type="button"
        onClick={() => onTabChange(id)}
        className="flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all duration-300 relative group"
      >
        {/* Active background indicator */}
        <div 
          className={`pointer-events-none absolute inset-0 bg-primary/10 rounded-xl transition-all duration-300 ${
            isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        />
        
        <div className="relative">
          <Icon 
            className={`w-6 h-6 transition-all duration-300 ${
              isActive 
                ? 'text-primary scale-110' 
                : 'text-muted-foreground group-hover:text-foreground'
            }`}
            strokeWidth={isActive ? 2.5 : 2}
          />
          {/* Active dot indicator */}
          <div 
            className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full transition-all duration-300 ${
              isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}
          />
        </div>
        
        <span 
          className={`text-xs transition-all duration-300 relative ${
            isActive 
              ? 'font-semibold text-primary' 
              : 'font-medium text-muted-foreground group-hover:text-foreground'
          }`}
        >
          {label}
        </span>
      </button>
    )
  }

  return (
    <nav className="relative z-30 shrink-0 bg-card border-t border-border/50 px-2 pb-safe">
      <div className="flex items-center justify-around h-16">
        {/* Left tabs */}
        {leftTabs.map(renderTab)}
        
        {/* Center publish button */}
        <div className="relative -mt-6">
          <button
            type="button"
            onClick={onPublish}
            className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/40 flex items-center justify-center hover:shadow-primary/60 hover:scale-105 active:scale-95 transition-all duration-300 group"
          >
            <Plus 
              className="w-7 h-7 transition-transform duration-300 group-hover:rotate-90" 
              strokeWidth={2.5} 
            />
          </button>
          {/* Glow effect */}
          <div className="pointer-events-none absolute inset-0 rounded-full bg-primary/30 blur-md -z-10 animate-pulse" />
        </div>
        
        {/* Right tabs */}
        {rightTabs.map(renderTab)}
      </div>
    </nav>
  )
}
