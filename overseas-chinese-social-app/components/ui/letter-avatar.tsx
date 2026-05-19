'use client'

// Color palette for avatar backgrounds
const avatarColors = [
  'bg-rose-500',
  'bg-orange-500', 
  'bg-amber-500',
  'bg-emerald-500',
  'bg-teal-500',
  'bg-cyan-500',
  'bg-blue-500',
  'bg-indigo-500',
  'bg-violet-500',
  'bg-purple-500',
  'bg-pink-500',
  'bg-red-500',
]

// Generate consistent color based on name
function getColorFromName(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return avatarColors[Math.abs(hash) % avatarColors.length]
}

// Get first letter (supports Chinese characters)
function getInitial(name: string): string {
  const firstChar = name.charAt(0)
  // If it's a Chinese character, return it directly
  if (/[\u4e00-\u9fa5]/.test(firstChar)) {
    return firstChar
  }
  // Otherwise return uppercase English letter
  return firstChar.toUpperCase()
}

interface LetterAvatarProps {
  name: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  isOnline?: boolean
  className?: string
}

const sizeClasses = {
  xs: 'w-5 h-5 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-14 h-14 text-lg',
}

const onlineDotSizes = {
  xs: 'w-1.5 h-1.5',
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3',
  xl: 'w-4 h-4',
}

export default function LetterAvatar({ 
  name, 
  size = 'md', 
  isOnline,
  className = '' 
}: LetterAvatarProps) {
  const bgColor = getColorFromName(name)
  const initial = getInitial(name)

  return (
    <div className={`relative inline-flex ${className}`}>
      <div 
        className={`${sizeClasses[size]} ${bgColor} rounded-full flex items-center justify-center text-white font-semibold shadow-sm`}
      >
        {initial}
      </div>
      {isOnline !== undefined && isOnline && (
        <div 
          className={`absolute bottom-0 right-0 ${onlineDotSizes[size]} bg-green-500 rounded-full border-2 border-background`}
        />
      )}
    </div>
  )
}
