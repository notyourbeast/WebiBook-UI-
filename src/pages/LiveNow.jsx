import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard'
import { mockEvents } from '../data/mockData'

function LiveNow() {
  const liveEvents = mockEvents.filter(event => event.isLive)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
        <h1 className="text-4xl font-bold text-white">Live Now</h1>
      </div>

      {liveEvents.length > 0 ? (
        <>
          {/* Featured Live Event */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Featured</h2>
            <div className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-gray-800 group">
              <img
                src={liveEvents[0].thumbnail}
                alt={liveEvents[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute top-6 left-6 flex items-center space-x-2 bg-red-500 px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-white">LIVE</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {liveEvents[0].tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium rounded-md bg-white/20 text-white backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-3">{liveEvents[0].title}</h2>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <img
                        src={liveEvents[0].host.avatar}
                        alt={liveEvents[0].host.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <span className="text-white font-medium">{liveEvents[0].host.name}</span>
                    </div>
                    <span className="text-white/80">{liveEvents[0].attendees} watching</span>
                  </div>
                  <Link
                    to={`/event/${liveEvents[0].id}`}
                    className="inline-block bg-white text-dark-bg font-semibold px-6 py-3 rounded-xl hover:bg-white/90 transition-colors"
                  >
                    Join Now
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* All Live Events */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">All Live Sessions</h2>
            <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
              {liveEvents.map((event) => (
                <div key={event.id} className="flex-shrink-0 w-[320px]">
                  <EventCard event={event} variant="compact" />
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No live sessions right now</h2>
          <p className="text-gray-400 mb-6">Check back later for live learning events</p>
          <Link
            to="/explore"
            className="inline-block bg-white text-dark-bg font-semibold px-6 py-3 rounded-xl hover:bg-white/90 transition-colors"
          >
            Explore Upcoming Events
          </Link>
        </div>
      )}
    </div>
  )
}

export default LiveNow

