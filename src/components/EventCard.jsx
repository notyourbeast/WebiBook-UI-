import { Link } from 'react-router-dom'

function EventCard({ event, variant = 'default' }) {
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
      'live-coding': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      ai: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
      design: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
      typescript: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      performance: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    }
    return colors[tag] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }

  const isCompact = variant === 'compact'

  return (
    <Link
      to={`/event/${event.id}`}
      className={`block group transition-all duration-200 hover:scale-[1.01] ${
        isCompact ? 'w-[280px] flex-shrink-0' : 'w-full'
      }`}
    >
      <div className="bg-dark-bg2 border border-dark-border rounded-2xl overflow-hidden hover:border-white/20 transition-colors">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-gray-800">
          <img
            src={event.thumbnail}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {event.isLive && (
            <div className="absolute top-3 left-3 flex items-center space-x-2 bg-red-500 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-white">LIVE</span>
            </div>
          )}
          <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg">
            <span className="text-xs text-white font-medium">{formatTime(event.time)}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            {event.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className={`px-2 py-0.5 text-xs font-medium rounded-md border ${getTagColor(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-white/90">
            {event.title}
          </h3>

          {/* Host Info */}
          <div className="flex items-center space-x-2 mb-3">
            <img
              src={event.host.avatar}
              alt={event.host.name}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-sm text-gray-400">{event.host.name}</span>
          </div>

          {/* Meta Info */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-4">
              <span>{event.duration} min</span>
              <span>{event.platform}</span>
            </div>
            <span>{event.attendees} attending</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default EventCard

