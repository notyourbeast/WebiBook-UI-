import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard'
import { mockEvents } from '../data/mockData'

function Home() {
  const [recommended, setRecommended] = useState([])
  const [trending, setTrending] = useState([])
  const [upcoming, setUpcoming] = useState([])
  const [feed, setFeed] = useState([])

  useEffect(() => {
    // Recommended for you
    setRecommended(mockEvents.slice(0, 5))
    
    // Trending live today
    setTrending(mockEvents.filter(e => e.isLive || e.tags.includes('trending')).slice(0, 5))
    
    // Upcoming this week
    const weekFromNow = new Date()
    weekFromNow.setDate(weekFromNow.getDate() + 7)
    setUpcoming(mockEvents.filter(e => {
      const eventDate = new Date(e.time)
      return eventDate > new Date() && eventDate < weekFromNow
    }).slice(0, 5))
    
    // Infinite feed
    setFeed(mockEvents)
  }, [])

  return (
    <div className="space-y-12">
      {/* Recommended for You */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Recommended for You</h2>
          <Link to="/explore" className="text-sm text-gray-400 hover:text-white transition-colors">
            See all →
          </Link>
        </div>
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
          {recommended.map((event) => (
            <EventCard key={event.id} event={event} variant="compact" />
          ))}
        </div>
      </section>

      {/* Trending Live Today */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Trending Live Today</h2>
          <Link to="/live" className="text-sm text-gray-400 hover:text-white transition-colors">
            View all →
          </Link>
        </div>
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
          {trending.map((event) => (
            <EventCard key={event.id} event={event} variant="compact" />
          ))}
        </div>
      </section>

      {/* Upcoming This Week */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Upcoming This Week</h2>
          <Link to="/explore" className="text-sm text-gray-400 hover:text-white transition-colors">
            See all →
          </Link>
        </div>
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
          {upcoming.map((event) => (
            <EventCard key={event.id} event={event} variant="compact" />
          ))}
        </div>
      </section>

      {/* Infinite Vertical Feed */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">All Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {feed.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home

