'use client'

interface SkeletonProps {
  className?: string
}

function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div 
      className={`animate-pulse bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:200%_100%] rounded-lg ${className}`}
    />
  )
}

export function CardSkeleton() {
  return (
    <div className="bg-card rounded-2xl p-4 border border-border/50">
      <div className="flex items-center gap-3 mb-3">
        <Skeleton className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <Skeleton className="h-4 w-24 mb-1" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
      <Skeleton className="h-5 w-3/4 mb-2" />
      <Skeleton className="h-4 w-1/2 mb-3" />
      <div className="flex gap-2 mb-3">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-14 rounded-full" />
      </div>
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <Skeleton className="h-6 w-14 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
        <Skeleton className="h-8 w-20 rounded-full" />
      </div>
    </div>
  )
}

export function DiscoverSkeleton() {
  return (
    <div className="flex flex-col h-full">
      {/* Header skeleton */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="w-10 h-10 rounded-full" />
        </div>
        <Skeleton className="h-12 w-full rounded-full mb-4" />
        <div className="flex gap-2 overflow-hidden">
          {[1, 2, 3, 4, 5].map(i => (
            <Skeleton key={i} className="h-9 w-16 rounded-full flex-shrink-0" />
          ))}
        </div>
      </div>
      {/* Cards skeleton */}
      <div className="flex-1 overflow-hidden px-4 pb-4">
        <div className="flex flex-col gap-4">
          {[1, 2, 3].map(i => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function ProfileSkeleton() {
  return (
    <div className="flex flex-col min-h-full pb-8 px-4 pt-4">
      <div className="flex items-center justify-between mb-6">
        <Skeleton className="h-7 w-16" />
        <Skeleton className="w-10 h-10 rounded-full" />
      </div>
      <div className="bg-card rounded-2xl p-5 border border-border/50 mb-4">
        <div className="flex items-center gap-4 mb-4">
          <Skeleton className="w-20 h-20 rounded-full" />
          <div className="flex-1">
            <Skeleton className="h-6 w-32 mb-2" />
            <Skeleton className="h-4 w-40 mb-2" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>
        <div className="flex justify-around py-3 bg-muted/30 rounded-xl">
          {[1, 2, 3].map(i => (
            <div key={i} className="text-center">
              <Skeleton className="h-6 w-10 mx-auto mb-1" />
              <Skeleton className="h-3 w-12" />
            </div>
          ))}
        </div>
      </div>
      <div className="bg-card rounded-2xl p-5 border border-border/50">
        <Skeleton className="h-6 w-28 mb-4" />
        <Skeleton className="h-[240px] w-full rounded-xl" />
      </div>
    </div>
  )
}

export function MessagesSkeleton() {
  return (
    <div className="flex flex-col h-full px-4 pt-4">
      <Skeleton className="h-7 w-16 mb-4" />
      <div className="flex flex-col gap-2">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-center gap-3 p-4 bg-card rounded-2xl border border-border/50">
            <Skeleton className="w-12 h-12 rounded-full" />
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-12" />
              </div>
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function DaziSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6">
      <Skeleton className="w-20 h-20 rounded-full mb-6" />
      <Skeleton className="h-6 w-24 mb-2" />
      <Skeleton className="h-4 w-48 mb-6" />
      <div className="w-full max-w-xs space-y-3">
        <Skeleton className="h-16 w-full rounded-2xl" />
        <Skeleton className="h-16 w-full rounded-2xl" />
      </div>
    </div>
  )
}

export default Skeleton
