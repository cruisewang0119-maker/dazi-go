'use client'

import { Search, SlidersHorizontal, ChevronDown, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { mockActivities, type Activity } from '@/lib/activity'
import { sortActivitiesForDemo } from '@/lib/demo-data'
import {
  BUDGET_OPTIONS,
  CITIES,
  EMPTY_PANEL_FILTERS,
  hasActivePanelFilters,
  matchesPanelFilters,
  matchesSearch,
  PEOPLE_OPTIONS,
  splitByHighlight,
  TIME_OPTIONS,
  type PanelFilters,
} from '@/lib/discover-filters'
import LetterAvatar from '@/components/ui/letter-avatar'
import EmptyState from '@/components/ui/empty-state'

const categories = ['全部', '吃饭', '喝酒', '咖啡', '看展', 'KTV', '其他']

const categoryColors: Record<string, string> = {
  吃饭: 'bg-primary',
  喝酒: 'bg-violet-500',
  咖啡: 'bg-amber-600',
  看展: 'bg-blue-500',
  KTV: 'bg-pink-500',
  其他: 'bg-slate-400',
}

interface DiscoverPageProps {
  onActivityClick: (activity: Activity) => void
  onInterested: (activity: Activity) => void
}

function HighlightText({ text, query }: { text: string; query: string }) {
  const parts = splitByHighlight(text, query)
  return (
    <>
      {parts.map((part, i) =>
        part.highlight ? (
          <span key={i} className="text-primary font-semibold">
            {part.text}
          </span>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  )
}

function FilterChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { id: T; label: string }[]
  value: T | null
  onChange: (id: T | null) => void
}) {
  return (
    <div className="mb-5">
      <p className="text-sm font-medium text-foreground mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const selected = value === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(selected ? null : opt.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selected
                  ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/30'
                  : 'bg-muted/50 text-muted-foreground border border-border/50 hover:border-primary/50'
              }`}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function CityFilterGroup({
  value,
  onChange,
}: {
  value: string | null
  onChange: (city: string | null) => void
}) {
  return (
    <div className="mb-5">
      <p className="text-sm font-medium text-foreground mb-2">城市</p>
      <div className="flex flex-wrap gap-2">
        {CITIES.map((city) => {
          const selected = value === city
          return (
            <button
              key={city}
              type="button"
              onClick={() => onChange(selected ? null : city)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selected
                  ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/30'
                  : 'bg-muted/50 text-muted-foreground border border-border/50 hover:border-primary/50'
              }`}
            >
              {city}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ActivityCard({
  activity,
  searchQuery,
  onActivityClick,
  onInterested,
}: {
  activity: Activity
  searchQuery: string
  onActivityClick: (activity: Activity) => void
  onInterested: (activity: Activity) => void
}) {
  const [interested, setInterested] = useState(false)
  const query = searchQuery.trim()

  const getTagColor = (tag: string) => {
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

  const categoryColor = categoryColors[activity.category] || 'bg-slate-400'

  return (
    <article className="bg-card rounded-2xl shadow-sm border border-border/50 transition-all hover:shadow-md overflow-hidden flex">
      <div className={`w-1 ${categoryColor} flex-shrink-0`} />

      <div className="flex-1 flex flex-col min-w-0">
        <div
          role="button"
          tabIndex={0}
          onClick={() => onActivityClick(activity)}
          onKeyDown={(e) => e.key === 'Enter' && onActivityClick(activity)}
          className="p-4 pb-2 cursor-pointer active:opacity-95"
        >
        <div className="flex items-center gap-3 mb-3">
          <LetterAvatar name={activity.user.name} size="md" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-medium text-card-foreground">{activity.user.name}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${getTagColor(activity.user.tag)}`}
              >
                {activity.user.tag}
              </span>
            </div>
          </div>
        </div>

        <h3 className="font-semibold text-card-foreground mb-2 leading-snug">
          <HighlightText text={activity.title} query={query} />
        </h3>

        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <span>{activity.time}</span>
          <span>·</span>
          <span>{activity.location}</span>
          <span>·</span>
          <span className="text-primary font-medium">还差{activity.spotsLeft}人</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {activity.tasteTags.map((tag, i) => (
            <span
              key={i}
              className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
            >
              <HighlightText text={tag} query={query} />
            </span>
          ))}
        </div>

          <div className="flex flex-wrap gap-1.5">
            {activity.interestTags.map((tag, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground"
              >
                <HighlightText text={tag} query={query} />
              </span>
            ))}
          </div>
        </div>

        <div className="px-4 pb-4 flex justify-end">
          <button
            type="button"
            onClick={() => {
              setInterested(true)
              onInterested(activity)
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              interested
                ? 'bg-primary text-primary-foreground scale-105'
                : 'bg-secondary text-secondary-foreground hover:bg-primary/10 hover:text-primary'
            }`}
          >
            {interested ? '已感兴趣' : '感兴趣'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default function DiscoverPage({ onActivityClick, onInterested }: DiscoverPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilterPanel, setShowFilterPanel] = useState(false)
  const [draftFilters, setDraftFilters] = useState<PanelFilters>(EMPTY_PANEL_FILTERS)
  const [appliedFilters, setAppliedFilters] = useState<PanelFilters>(EMPTY_PANEL_FILTERS)
  const [panelFilterApplied, setPanelFilterApplied] = useState(false)

  const filteredActivities = useMemo(() => {
    const filtered = mockActivities.filter((activity) => {
      if (selectedCategory !== '全部' && activity.category !== selectedCategory) return false
      if (!matchesSearch(activity, searchQuery)) return false
      if (panelFilterApplied && !matchesPanelFilters(activity, appliedFilters)) return false
      return true
    })
    return sortActivitiesForDemo(filtered)
  }, [selectedCategory, searchQuery, appliedFilters, panelFilterApplied])

  const displayCity = appliedFilters.city ?? '伦敦'
  const showResultCount =
    panelFilterApplied ||
    selectedCategory !== '全部' ||
    searchQuery.trim().length > 0

  const openFilterPanel = () => {
    setDraftFilters(appliedFilters)
    setShowFilterPanel(true)
  }

  const applyFilters = () => {
    setAppliedFilters(draftFilters)
    setPanelFilterApplied(hasActivePanelFilters(draftFilters))
    setShowFilterPanel(false)
  }

  const resetDraftFilters = () => {
    setDraftFilters(EMPTY_PANEL_FILTERS)
  }

  return (
    <div className="relative flex flex-col h-full overflow-hidden">
      <div className="px-4 pt-4 pb-2 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={openFilterPanel}
            className="flex items-center gap-1 text-card-foreground font-medium hover:text-primary transition-colors"
          >
            <span>📍</span>
            <span>{displayCity}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={openFilterPanel}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm border transition-colors ${
              panelFilterApplied
                ? 'bg-primary/10 border-primary text-primary'
                : 'bg-card border-border/50 hover:border-primary/50 text-muted-foreground'
            }`}
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="说说你想吃什么、去哪玩..."
            className="w-full h-12 pl-12 pr-4 rounded-full bg-card border border-border/50 text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/30'
                  : 'bg-card text-muted-foreground border border-border/50 hover:bg-secondary hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 min-h-0">
        {showResultCount && (
          <p className="text-sm text-muted-foreground mb-3">
            找到 <span className="text-primary font-semibold">{filteredActivities.length}</span>{' '}
            个活动
          </p>
        )}

        {filteredActivities.length > 0 ? (
          <div className="flex flex-col gap-4">
            {filteredActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                searchQuery={searchQuery}
                onActivityClick={onActivityClick}
                onInterested={onInterested}
              />
            ))}
          </div>
        ) : (
          <EmptyState type="search" />
        )}
      </div>

      {showFilterPanel && (
        <div className="absolute inset-0 z-20 flex flex-col">
          <button
            type="button"
            aria-label="关闭筛选"
            className="flex-1 bg-black/40"
            onClick={() => setShowFilterPanel(false)}
          />

          <div className="bg-card rounded-t-3xl border-t border-border/50 shadow-2xl max-h-[78%] flex flex-col animate-fade-in">
            <div className="flex items-center justify-between px-4 py-4 border-b border-border/50">
              <h2 className="text-lg font-semibold text-foreground">筛选活动</h2>
              <button
                type="button"
                onClick={() => setShowFilterPanel(false)}
                className="p-2 rounded-full hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <CityFilterGroup
                value={draftFilters.city}
                onChange={(city) => setDraftFilters((prev) => ({ ...prev, city }))}
              />
              <FilterChipGroup
                label="时间"
                options={TIME_OPTIONS}
                value={draftFilters.time}
                onChange={(time) => setDraftFilters((prev) => ({ ...prev, time }))}
              />
              <FilterChipGroup
                label="人数"
                options={PEOPLE_OPTIONS}
                value={draftFilters.people}
                onChange={(people) => setDraftFilters((prev) => ({ ...prev, people }))}
              />
              <FilterChipGroup
                label="预算"
                options={BUDGET_OPTIONS}
                value={draftFilters.budget}
                onChange={(budget) => setDraftFilters((prev) => ({ ...prev, budget }))}
              />
            </div>

            <div className="px-4 py-4 border-t border-border/50 flex gap-3">
              <button
                type="button"
                onClick={resetDraftFilters}
                className="flex-1 py-3 rounded-xl border border-border/50 text-muted-foreground font-medium hover:bg-muted/50 transition-colors"
              >
                重置
              </button>
              <button
                type="button"
                onClick={applyFilters}
                className="flex-[2] py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-sm shadow-primary/30 hover:bg-primary/90 active:scale-[0.98] transition-all"
              >
                筛选
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
