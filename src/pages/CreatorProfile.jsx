import { useParams, Link } from 'react-router-dom'
import EventCard from '../components/EventCard'
import { mockCreators, mockEvents } from '../data/mockData'

function CreatorProfile() {
  const { username } = useParams()
  const creator = mockCreators[0] // In real app, fetch by username

  if (!creator) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-white mb-4">Creator not found</h1>
        <Link to="/" className="text-blue-400 hover:text-blue-300">
          Go back home
        </Link>
      </div>
    )
  }

  const upcomingEvents = mockEvents.filter(e => 
    e.host.name === creator.name && new Date(e.time) > new Date()
  )
  const pastEvents = mockEvents.filter(e => 
    e.host.name === creator.name && new Date(e.time) < new Date()
  )

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="relative w-full h-[300px] rounded-2xl overflow-hidden bg-gray-800">
        <img
          src={creator.banner}
          alt={creator.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent"></div>
      </div>

      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end space-y-4 md:space-y-0 md:space-x-6 -mt-20 relative z-10">
        <img
          src={creator.avatar}
          alt={creator.name}
          className="w-32 h-32 rounded-full border-4 border-dark-bg"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white mb-2">{creator.name}</h1>
          <p className="text-gray-400 mb-4">{creator.username}</p>
          <p className="text-gray-300 max-w-2xl">{creator.bio}</p>
        </div>
        <button className="px-6 py-3 bg-white text-dark-bg font-semibold rounded-xl hover:bg-white/90 transition-colors">
          Follow
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 p-6 bg-dark-bg2 border border-dark-border rounded-xl">
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">{creator.followers.toLocaleString()}</div>
          <div className="text-sm text-gray-400">Followers</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">{creator.sessionsHosted}</div>
          <div className="text-sm text-gray-400">Sessions Hosted</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">{creator.rating}</div>
          <div className="text-sm text-gray-400">Rating</div>
        </div>
      </div>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Past Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}

      {upcomingEvents.length === 0 && pastEvents.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">No events yet.</p>
        </div>
      )}
    </div>
  )
}

export default CreatorProfile

