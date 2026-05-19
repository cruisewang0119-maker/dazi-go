'use client'

import { useState } from 'react'
import {
  X,
  Utensils,
  Wine,
  Coffee,
  Palette,
  Mic2,
  MoreHorizontal,
  MapPin,
  Users,
  Sparkles,
  Loader2,
} from 'lucide-react'
import type { Activity } from '@/lib/activity'
import { buildPublishedActivity } from '@/lib/build-published-activity'
import { fetchPublishAssist } from '@/lib/publish-assist'
import { cn } from '@/lib/utils'

interface PublishPageProps {
  onClose: () => void
  onPublishSuccess: (activity: Activity) => void
}

const activityTypes = [
  { id: 'eat', label: '吃饭', icon: Utensils },
  { id: 'drink', label: '喝酒', icon: Wine },
  { id: 'coffee', label: '咖啡', icon: Coffee },
  { id: 'exhibition', label: '看展', icon: Palette },
  { id: 'ktv', label: 'KTV', icon: Mic2 },
  { id: 'other', label: '其他', icon: MoreHorizontal },
]

const timeOptions = [
  { id: 'today', label: '今天' },
  { id: 'tomorrow', label: '明天' },
  { id: 'weekend', label: '本周末' },
]

const timeSlots = [
  { id: 'lunch', label: '午餐时段' },
  { id: 'afternoon', label: '下午' },
  { id: 'dinner', label: '晚餐时段' },
  { id: 'night', label: '晚上' },
]

const budgetOptions = [
  { id: 'low', label: '£20以下' },
  { id: 'mid', label: '£20-50' },
  { id: 'high', label: '£50+' },
]

const atmosphereTags = [
  '随性聊天型',
  '深度交流型',
  '只吃饭不尬聊型',
  '探店打卡型',
]

const welcomeTags = ['留学生', '新移民', '外派', '不限']

type HighlightField =
  | 'description'
  | 'type'
  | 'time'
  | 'location'
  | 'budget'
  | 'vibe'

export default function PublishPage({ onClose, onPublishSuccess }: PublishPageProps) {
  const [description, setDescription] = useState('')
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null)
  const [location, setLocation] = useState('')
  const [peopleCount, setPeopleCount] = useState(2)
  const [selectedBudget, setSelectedBudget] = useState<string | null>(null)
  const [selectedAtmosphere, setSelectedAtmosphere] = useState<string[]>([])
  const [selectedWelcome, setSelectedWelcome] = useState<string[]>([])
  const [aiLoading, setAiLoading] = useState(false)
  const [highlights, setHighlights] = useState<Set<HighlightField>>(new Set())

  const showStep2 = description.length > 0
  const showStep3 = showStep2 && selectedType && selectedDate && location
  const canUseAi = description.trim().length > 10

  const flashFields = (fields: HighlightField[]) => {
    setHighlights(new Set(fields))
    setTimeout(() => setHighlights(new Set()), 500)
  }

  const toggleAtmosphere = (tag: string) => {
    setSelectedAtmosphere((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    )
  }

  const toggleWelcome = (tag: string) => {
    setSelectedWelcome((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    )
  }

  const handleAiOrganize = async () => {
    if (!canUseAi || aiLoading) return

    setAiLoading(true)
    try {
      const { data } = await fetchPublishAssist(description.trim())
      const filled: HighlightField[] = []

      if (data.title) {
        setDescription(data.title)
        filled.push('description')
      }
      if (data.selectedType) {
        setSelectedType(data.selectedType)
        filled.push('type')
      }
      if (data.selectedDate) {
        setSelectedDate(data.selectedDate)
        filled.push('time')
      }
      if (data.location) {
        setLocation(data.location)
        filled.push('location')
      }
      if (data.selectedBudget) {
        setSelectedBudget(data.selectedBudget)
        filled.push('budget')
      }
      if (data.vibeTag) {
        setSelectedAtmosphere([data.vibeTag])
        filled.push('vibe')
      }

      if (filled.length > 0) {
        flashFields(filled)
      }
    } finally {
      setAiLoading(false)
    }
  }

  const handlePublish = () => {
    if (!description || !selectedType || !selectedDate || !location) return

    const activity = buildPublishedActivity({
      description,
      selectedType,
      selectedDate,
      selectedTimeSlot,
      location,
      peopleCount,
      selectedBudget,
      selectedAtmosphere,
    })

    onPublishSuccess(activity)
  }

  const highlightClass = (field: HighlightField) =>
    highlights.has(field) ? 'ai-fill-highlight p-1 -m-1' : ''

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col max-w-md mx-auto lg:max-w-lg xl:max-w-xl">
      <header className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <button
          onClick={onClose}
          className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors"
        >
          <X className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="text-lg font-semibold text-foreground">发布搭子活动</h1>
        <div className="w-10" />
      </header>

      <div className="flex-1 overflow-y-auto pb-24">
        <section className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center">
              1
            </span>
            <h2 className="text-base font-semibold text-foreground">说说你的想法</h2>
          </div>

          <div className={cn('relative', highlightClass('description'))}>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="例如：想找人一起去试试新开的云南菜，喜欢聊科技或电影的优先～"
              className="w-full h-32 p-4 pb-12 bg-muted/50 border border-border/50 rounded-2xl text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
            />
            {canUseAi && (
              <button
                type="button"
                onClick={handleAiOrganize}
                disabled={aiLoading}
                className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium shadow-sm shadow-primary/30 hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-70"
              >
                {aiLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    整理中
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    AI帮我整理
                  </>
                )}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>输入超过10字后，可用 AI 自动填写下方表单</span>
          </div>
        </section>

        <section
          className={`border-t border-border/30 transition-all duration-300 ${showStep2 ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}
        >
          <div className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center">
                2
              </span>
              <h2 className="text-base font-semibold text-foreground">活动信息</h2>
            </div>

            <div className={cn('mb-5', highlightClass('type'))}>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                活动类型
              </label>
              <div className="grid grid-cols-3 gap-2">
                {activityTypes.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedType(id)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all ${
                      selectedType === id
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border/50 bg-muted/30 text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={cn('mb-5', highlightClass('time'))}>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                时间选择
              </label>
              <div className="flex gap-2 mb-2">
                {timeOptions.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedDate(id)}
                    className={`flex-1 py-2 px-3 rounded-xl border text-sm font-medium transition-all ${
                      selectedDate === id
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border/50 bg-muted/30 text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 flex-wrap">
                {timeSlots.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedTimeSlot(id)}
                    className={`py-1.5 px-3 rounded-full border text-xs font-medium transition-all ${
                      selectedTimeSlot === id
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border/50 bg-muted/30 text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className={cn('mb-5', highlightClass('location'))}>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                城市+区域
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="如：伦敦 Shoreditch"
                  className="w-full py-3 pl-10 pr-4 bg-muted/50 border border-border/50 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                人数 <span className="text-primary font-semibold">{peopleCount}人</span>
              </label>
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-muted-foreground" />
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={peopleCount}
                  onChange={(e) => setPeopleCount(parseInt(e.target.value))}
                  className="flex-1 h-2 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
                />
                <span className="text-sm text-muted-foreground w-8">1-5</span>
              </div>
            </div>

            <div className={highlightClass('budget')}>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                人均预算
              </label>
              <div className="flex gap-2">
                {budgetOptions.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedBudget(id)}
                    className={`flex-1 py-2.5 px-3 rounded-xl border text-sm font-medium transition-all ${
                      selectedBudget === id
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border/50 bg-muted/30 text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className={`border-t border-border/30 transition-all duration-300 ${showStep3 ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}
        >
          <div className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center">
                3
              </span>
              <h2 className="text-base font-semibold text-foreground">你是谁</h2>
            </div>

            <div className={cn('mb-5', highlightClass('vibe'))}>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                活动氛围（可多选）
              </label>
              <div className="flex flex-wrap gap-2">
                {atmosphereTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleAtmosphere(tag)}
                    className={`py-2 px-4 rounded-full border text-sm font-medium transition-all ${
                      selectedAtmosphere.includes(tag)
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border/50 bg-muted/30 text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                欢迎人群（可多选）
              </label>
              <div className="flex flex-wrap gap-2">
                {welcomeTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleWelcome(tag)}
                    className={`py-2 px-4 rounded-full border text-sm font-medium transition-all ${
                      selectedWelcome.includes(tag)
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border/50 bg-muted/30 text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border/50 max-w-md mx-auto lg:max-w-lg xl:max-w-xl">
        <button
          onClick={handlePublish}
          className="w-full py-4 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground font-semibold text-base rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/50 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!description || !selectedType || !selectedDate || !location}
        >
          发布，让AI来匹配
        </button>
      </div>
    </div>
  )
}
