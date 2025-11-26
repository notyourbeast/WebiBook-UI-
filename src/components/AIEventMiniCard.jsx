import { Link } from 'react-router-dom'

function AIEventMiniCard({ event }) {
  const formatTime = (timeString) => {
    const date = new Date(timeString)
    const now = new Date()
    const diff = date - now

    if (diff < 0) return 'Past'
    if (diff < 3600000) return 'Starting soon'
    if (diff < 86400000) return `Today ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
    if (diff < 604800000) return date.toLocaleDateString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' })
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
  }

  const getTagColor = (tag) => {
    const colors = {
      free: 'bg-green-500/20 text-green-400 border-green-500/30',
      paid: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      trending: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      beginner: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      intermediate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      advanced: 'bg-red-500/20 text-red-400 border-red-500/30',
      business: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
      ai: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
      portfolio: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      networking: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      writing: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      productivity: 'bg-green-500/20 text-green-400 border-green-500/30',
      inspiration: 'bg-orange-500/20 text-orange-400 border-orange-500/30'
    }
    return colors[tag] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }

  return (
    <div className="bg-dark-bg2 border border-white/[0.08] rounded-xl overflow-hidden hover:border-white/[0.12] hover:bg-white/[0.03] transition-all duration-200">
      <div className="flex flex-col md:flex-row">
        {/* Thumbnail */}
        <div className="relative w-full md:w-32 h-32 md:h-auto flex-shrink-0 bg-gray-800">
          <img
            src={event.thumbnail}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-4 space-y-3">
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {event.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className={`px-2 py-0.5 text-xs font-medium rounded-md border ${getTagColor(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-white font-semibold text-base leading-tight">
            {event.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-400 line-clamp-2">
            {event.description}
          </p>

          {/* Meta & Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-white/[0.08]">
            <div className="flex items-center space-x-3 text-xs text-gray-500">
              <span>{formatTime(event.date)}</span>
              <span>•</span>
              <span>{event.duration} min</span>
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 rounded-lg border border-white/10 transition-colors">
                Get Reminder
              </button>
              <Link
                to={`/event/${event.id}`}
                className="px-3 py-1.5 text-xs font-medium text-white hover:text-white/80 transition-colors"
              >
                View Details →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIEventMiniCard

