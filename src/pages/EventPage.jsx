import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import EventCard from '../components/EventCard'
import { mockEvents } from '../data/mockData'

function EventPage() {
  const { id } = useParams()
  const [saved, setSaved] = useState(false)
  const event = mockEvents.find(e => e.id === parseInt(id))

  if (!event) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-white mb-4">Event not found</h1>
        <Link to="/" className="text-blue-400 hover:text-blue-300">
          Go back home
        </Link>
      </div>
    )
  }

  const formatTime = (timeString) => {
    const date = new Date(timeString)
    return date.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    })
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

  const relatedEvents = mockEvents.filter(e => e.id !== event.id).slice(0, 4)

  return (
    <div className="space-y-8">
      {/* Banner Image */}
      <div className="relative w-full h-[400px] rounded-2xl overflow-hidden bg-gray-800">
        <img
          src={event.thumbnail}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        {event.isLive && (
          <div className="absolute top-6 left-6 flex items-center space-x-2 bg-red-500 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-white">LIVE NOW</span>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title and Tags */}
          <div>
            <h1 className="text-4xl font-bold text-white mb-4">{event.title}</h1>
            <div className="flex flex-wrap gap-2 mb-6">
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 text-sm font-medium rounded-md border ${getTagColor(tag)}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Host Info */}
          <div className="flex items-center space-x-4 p-4 bg-dark-bg2 border border-dark-border rounded-xl">
            <img
              src={event.host.avatar}
              alt={event.host.name}
              className="w-16 h-16 rounded-full"
            />
            <div>
              <Link
                to={`/creator/${event.host.name.toLowerCase().replace(' ', '')}`}
                className="text-lg font-semibold text-white hover:text-white/80 transition-colors"
              >
                {event.host.name}
              </Link>
              <p className="text-sm text-gray-400">{event.host.followers.toLocaleString()} followers</p>
            </div>
          </div>

          {/* Description */}
          <div className="p-6 bg-dark-bg2 border border-dark-border rounded-xl">
            <h2 className="text-xl font-semibold text-white mb-3">About this event</h2>
            <p className="text-gray-300 leading-relaxed">{event.description}</p>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-4">
          <div className="p-6 bg-dark-bg2 border border-dark-border rounded-xl sticky top-24">
            {/* Time */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-400 mb-2">Date & Time</h3>
              <p className="text-white font-medium">{formatTime(event.time)}</p>
            </div>

            {/* Duration */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-400 mb-2">Duration</h3>
              <p className="text-white font-medium">{event.duration} minutes</p>
            </div>

            {/* Platform */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-400 mb-2">Platform</h3>
              <p className="text-white font-medium">{event.platform}</p>
            </div>

            {/* Attendees */}
            <div className="mb-6 pb-6 border-b border-dark-border">
              <h3 className="text-sm font-medium text-gray-400 mb-2">Attendees</h3>
              <p className="text-white font-medium">{event.attendees.toLocaleString()} people</p>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <button className="w-full bg-white text-dark-bg font-semibold py-3 px-4 rounded-xl hover:bg-white/90 transition-colors">
                Get Reminder
              </button>
              <button
                onClick={() => setSaved(!saved)}
                className={`w-full border font-semibold py-3 px-4 rounded-xl transition-colors ${
                  saved
                    ? 'bg-blue-500/20 border-blue-500/50 text-blue-400'
                    : 'border-dark-border text-white hover:border-white/30'
                }`}
              >
                {saved ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Sessions */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-6">Related Sessions</h2>
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
          {relatedEvents.map((relatedEvent) => (
            <EventCard key={relatedEvent.id} event={relatedEvent} variant="compact" />
          ))}
        </div>
      </section>
    </div>
  )
}

export default EventPage

