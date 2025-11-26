import { useState } from 'react'
import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard'
import ActivityStrip from '../components/ActivityStrip'
import PersonaSelector from '../components/PersonaSelector'
import CreatorTrailers from '../components/CreatorTrailers'
import { mockEvents, mockCategories } from '../data/mockData'

function Explore() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [filters, setFilters] = useState({
    free: false,
    paid: false,
    beginner: false,
    intermediate: false,
    advanced: false
  })

  const toggleFilter = (filterKey) => {
    setFilters(prev => ({
      ...prev,
      [filterKey]: !prev[filterKey]
    }))
  }

  const filteredEvents = mockEvents.filter(event => {
    if (selectedCategory && !event.tags.some(tag => tag === selectedCategory.toLowerCase())) {
      return false
    }
    
    const activeFilters = Object.entries(filters).filter(([_, active]) => active)
    if (activeFilters.length > 0) {
      return activeFilters.some(([filterKey]) => event.tags.includes(filterKey))
    }
    
    return true
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-4xl font-bold text-white mb-2">Explore</h1>
        <p className="text-gray-400 text-lg">Discover events, topics, and creators</p>
      </div>

      {/* Activity Strip - Full Width */}
      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <ActivityStrip />
      </div>

      {/* Persona Selector */}
      <PersonaSelector />

      {/* Creator Trailers */}
      <CreatorTrailers />

      {/* Category Grid */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {mockCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
              className={`p-6 bg-dark-bg2 border rounded-xl text-left transition-all hover:scale-[1.02] ${
                selectedCategory === category.name
                  ? 'border-white/30 bg-white/5'
                  : 'border-dark-border hover:border-white/20'
              }`}
            >
              <div className="text-3xl mb-3">{category.icon}</div>
              <h3 className="text-white font-semibold mb-1">{category.name}</h3>
              <p className="text-sm text-gray-400">{category.count} events</p>
            </button>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section>
        <h2 className="text-xl font-bold text-white mb-4">Filters</h2>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => toggleFilter('free')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filters.free
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : 'bg-dark-bg2 text-gray-400 border border-dark-border hover:border-white/20'
            }`}
          >
            Free
          </button>
          <button
            onClick={() => toggleFilter('paid')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filters.paid
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-dark-bg2 text-gray-400 border border-dark-border hover:border-white/20'
            }`}
          >
            Paid
          </button>
          <button
            onClick={() => toggleFilter('beginner')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filters.beginner
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                : 'bg-dark-bg2 text-gray-400 border border-dark-border hover:border-white/20'
            }`}
          >
            Beginner
          </button>
          <button
            onClick={() => toggleFilter('intermediate')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filters.intermediate
                ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                : 'bg-dark-bg2 text-gray-400 border border-dark-border hover:border-white/20'
            }`}
          >
            Intermediate
          </button>
          <button
            onClick={() => toggleFilter('advanced')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filters.advanced
                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : 'bg-dark-bg2 text-gray-400 border border-dark-border hover:border-white/20'
            }`}
          >
            Advanced
          </button>
        </div>
      </section>

      {/* Search Results */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            {selectedCategory ? `${selectedCategory} Events` : 'All Events'}
          </h2>
          <span className="text-sm text-gray-400">{filteredEvents.length} events found</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        {filteredEvents.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No events found matching your filters.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default Explore

