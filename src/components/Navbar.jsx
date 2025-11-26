import { Link } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-dark-bg2/80 backdrop-blur-md border-b border-dark-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-white">WebiBook</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-8">
            <div
              className={`relative transition-all duration-200 ${
                searchFocused
                  ? 'ring-2 ring-white/20 rounded-xl'
                  : 'rounded-xl border border-dark-border'
              }`}
            >
              <input
                type="text"
                placeholder="Search events, creators, topics..."
                className="w-full px-4 py-2.5 bg-dark-bg2/50 border-0 rounded-xl text-[#eaeaea] placeholder:text-gray-500 focus:outline-none focus:ring-0"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <svg
                  className="w-5 h-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Avatar */}
          <div className="flex items-center space-x-4">
            <Link
              to="/ai-planner"
              className="hidden sm:block px-4 py-2 text-sm font-medium text-[#eaeaea] hover:text-white transition-colors"
            >
              AI Planner
            </Link>
            <Link
              to="/discover"
              className="hidden sm:block px-4 py-2 text-sm font-medium text-[#eaeaea] hover:text-white transition-colors"
            >
              Discover
            </Link>
            <Link
              to="/live"
              className="hidden sm:block px-4 py-2 text-sm font-medium text-[#eaeaea] hover:text-white transition-colors"
            >
              Live Now
            </Link>
            <Link
              to="/explore"
              className="hidden sm:block px-4 py-2 text-sm font-medium text-[#eaeaea] hover:text-white transition-colors"
            >
              Explore
            </Link>
            <button className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center hover:scale-105 transition-transform">
              <span className="text-white text-sm font-medium">U</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

