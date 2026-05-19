'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, X, Zap, Send, Bot } from 'lucide-react'
import LetterAvatar from '@/components/ui/letter-avatar'
import type { Activity } from '@/lib/activity'
import {
  buildIcebreakerRequest,
  fetchIcebreakerTopics,
} from '@/lib/icebreaker'
import {
  DEMO_CHAT_GREETING,
  DEMO_ICEBREAKER_TOPICS,
  isDemoPublishedActivity,
} from '@/lib/demo-data'

interface ChatUser {
  id: number
  name: string
  city: string
  tag: string
  tagColor: string
}

interface ChatPageProps {
  user: ChatUser
  activityInfo: string
  activity: Activity | null
  theirInterestTags: string[]
  onBack: () => void
}

const mockMessages = [
  {
    id: 1,
    type: 'system',
    content: 'AI已为你们找到3个共同话题',
  },
  {
    id: 2,
    type: 'sent',
    content:
      '嗨！看到你也对云南菜感兴趣，我是小明，在伦敦读研，平时喜欢聊AI相关的话题，这周六你有空一起去试试吗？',
  },
  {
    id: 3,
    type: 'received',
    content: '你好呀！我也超想去那家店的，种草好久了～周六晚上可以的，你一般几点方便？',
  },
  {
    id: 4,
    type: 'ai-hint',
    content: '可以问问她平时都去哪探店',
  },
  {
    id: 5,
    type: 'sent',
    content: '6点左右怎么样？对了你平时在伦敦都去哪探店呀？有什么推荐吗',
  },
  {
    id: 6,
    type: 'received',
    content: '6点OK！我一般看小红书和INS，最近发现Soho那边新开了几家不错的，改天可以一起去～',
  },
]

function ThinkingDots() {
  return (
    <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
      <span>AI思考中</span>
      <span className="inline-flex gap-0.5 ml-0.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="thinking-dot inline-block w-1 h-1 rounded-full bg-muted-foreground"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </span>
    </span>
  )
}

export default function ChatPage({
  user,
  activityInfo,
  activity,
  theirInterestTags,
  onBack,
}: ChatPageProps) {
  const [messages, setMessages] = useState(mockMessages)
  const [inputValue, setInputValue] = useState('')
  const [showAiSuggestion, setShowAiSuggestion] = useState(true)
  const [showTopicPanel, setShowTopicPanel] = useState(false)
  const isDemo = isDemoPublishedActivity(activity)
  const [icebreakerTopics, setIcebreakerTopics] = useState<string[]>(() =>
    isDemo ? [...DEMO_ICEBREAKER_TOPICS] : [],
  )
  const [topicsLoading, setTopicsLoading] = useState(!isDemo)
  const fetchStarted = useRef(false)

  const aiGreeting = isDemo
    ? DEMO_CHAT_GREETING
    : `嗨！看到你也对云南菜感兴趣～\n我是小林，在伦敦读研，平时喜欢聊AI相关的话题，\n这周六你有空一起去试试吗？`

  useEffect(() => {
    if (fetchStarted.current) return
    fetchStarted.current = true

    if (isDemoPublishedActivity(activity)) {
      setIcebreakerTopics([...DEMO_ICEBREAKER_TOPICS])
      setTopicsLoading(false)
      return
    }

    const payload = buildIcebreakerRequest(theirInterestTags, activity)

    fetchIcebreakerTopics(payload, user.name, activity).then(({ topics }) => {
      setIcebreakerTopics(topics)
      setTopicsLoading(false)
    })
  }, [activity, theirInterestTags, user.name])

  const handleUseGreeting = () => {
    setInputValue(aiGreeting.replace(/\n/g, ''))
    setShowAiSuggestion(false)
  }

  const handleSend = () => {
    if (!inputValue.trim()) return
    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        type: 'sent',
        content: inputValue,
      },
    ])
    setInputValue('')
    setShowTopicPanel(false)
  }

  const handleUseTopic = (topic: string) => {
    setInputValue(topic)
    setShowTopicPanel(false)
  }

  const handleToggleTopicPanel = () => {
    setShowTopicPanel((prev) => !prev)
  }

  return (
    <div className="h-full w-full min-h-0 bg-background flex flex-col">
      <header className="px-4 py-3 border-b border-border/50 bg-background">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <LetterAvatar name={user.name} size="md" isOnline={true} />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">{user.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${user.tagColor}`}>
                  搭子候选人
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">{activityInfo}</p>
          </div>
        </div>
      </header>

      {showAiSuggestion && (
        <div className="p-4">
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 relative">
            <button
              onClick={() => setShowAiSuggestion(false)}
              className="absolute top-2 right-2 p-1 rounded-full hover:bg-blue-100 transition-colors"
            >
              <X className="w-4 h-4 text-blue-400" />
            </button>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1 pr-4">
                <p className="text-sm font-medium text-blue-800 mb-2">AI建议开场白</p>
                <p className="text-sm text-blue-700 leading-relaxed whitespace-pre-line">
                  {aiGreeting}
                </p>
                <button
                  onClick={handleUseGreeting}
                  className="mt-3 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 active:scale-[0.98] transition-all"
                >
                  用这个
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-3">
        {messages.map((msg) => {
          if (msg.type === 'system') {
            return (
              <div key={msg.id} className="flex justify-center">
                <span className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
                  {msg.content}
                </span>
              </div>
            )
          }

          if (msg.type === 'ai-hint') {
            return (
              <div key={msg.id} className="flex justify-center">
                <span className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full flex items-center gap-1">
                  <span>💡</span> {msg.content}
                </span>
              </div>
            )
          }

          if (msg.type === 'sent') {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[80%] bg-gradient-to-br from-primary to-primary/90 text-primary-foreground px-4 py-3 rounded-2xl rounded-br-md shadow-sm">
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                </div>
              </div>
            )
          }

          if (msg.type === 'received') {
            return (
              <div key={msg.id} className="flex justify-start gap-2">
                <LetterAvatar name={user.name} size="sm" />
                <div className="max-w-[75%] bg-card border border-border/50 px-4 py-3 rounded-2xl rounded-bl-md shadow-sm">
                  <p className="text-sm leading-relaxed text-foreground">{msg.content}</p>
                </div>
              </div>
            )
          }

          return null
        })}
      </div>

      {showTopicPanel && (
        <div className="px-4 py-3 bg-muted/50 border-t border-border/50">
          <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
            <Zap className="w-3 h-3 text-primary" />
            AI破冰话题
          </p>
          {topicsLoading ? (
            <div className="py-4 flex justify-center">
              <ThinkingDots />
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {icebreakerTopics.map((topic, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleUseTopic(topic)}
                  className="text-left text-sm text-foreground bg-card border border-border/50 px-3 py-2.5 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all active:scale-[0.99]"
                >
                  {topic}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="p-4 bg-background border-t border-border/50">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleTopicPanel}
            className={`p-3 rounded-xl transition-all ${
              showTopicPanel
                ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/30'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            <Zap className="w-5 h-5" />
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="输入消息..."
              className="w-full px-4 py-3 bg-muted rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <button
            type="button"
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="p-3 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-xl hover:shadow-md hover:shadow-primary/30 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
