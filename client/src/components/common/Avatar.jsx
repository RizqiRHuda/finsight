import { User } from 'lucide-react'

const Avatar = () => {
  return (
    <div className="group relative">
      <div
        className="flex h-9 w-9 items-center justify-center rounded-full
        bg-gradient-to-br from-emerald-500/90 to-emerald-700/90
        border border-emerald-400/30
        shadow-sm
        transition
        group-hover:scale-105
        group-hover:shadow-emerald-500/20"
      >
        <User className="h-4 w-4 text-white opacity-90" />
      </div>
    </div>
  )
}

export default Avatar
