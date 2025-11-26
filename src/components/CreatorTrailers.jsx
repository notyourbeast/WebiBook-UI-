import { useRef, useState } from 'react'
import { creatorTrailers } from '../data/trailerData'

function CreatorTrailers() {
  const videoRefs = useRef({})

  const handleMouseEnter = (trailerId) => {
    const video = videoRefs.current[trailerId]
    if (video) {
      video.play().catch(() => {
        // Handle autoplay restrictions
      })
    }
  }

  const handleMouseLeave = (trailerId) => {
    const video = videoRefs.current[trailerId]
    if (video) {
      video.pause()
      video.currentTime = 0
    }
  }

  const handleCardClick = (trailer) => {
    // Placeholder handler
    console.log('Clicked trailer:', trailer.eventTitle)
  }

  return (
    <section className="py-6 md:py-8 border-b border-white/5">
      <h2 className="text-xl font-semibold text-white/90 mb-1">Creator Trailers</h2>
      <p className="text-sm text-white/50 mb-4">Short previews from creators hosting this week</p>
      
      {/* Horizontal Scroll Container */}
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 -mx-4 px-4">
        {creatorTrailers.map((trailer) => (
          <div
            key={trailer.id}
            onClick={() => handleCardClick(trailer)}
            onMouseEnter={() => handleMouseEnter(trailer.id)}
            onMouseLeave={() => handleMouseLeave(trailer.id)}
            className="min-w-[240px] max-w-[280px] h-[360px] rounded-xl relative overflow-hidden bg-[#111113] border border-white/10 cursor-pointer snap-start transform-gpu transition-all duration-200 ease-out hover:border-white/20 hover:shadow-[0_0_16px_rgba(255,255,255,0.06)] hover:scale-[1.02] flex-shrink-0"
          >
            {/* Video */}
            <video
              ref={(el) => (videoRefs.current[trailer.id] = el)}
              className="absolute inset-0 object-cover w-full h-full transition-opacity duration-200"
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src={trailer.videoUrl} type="video/mp4" />
            </video>

            {/* Gradient Overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/70 to-transparent"></div>

            {/* Text Overlay */}
            <div className="absolute bottom-3 left-3 right-3 text-white">
              {/* Creator Info */}
              <div className="flex items-center space-x-2 mb-2">
                <img
                  src={trailer.creatorAvatar}
                  alt={trailer.creatorName}
                  className="h-7 w-7 rounded-full border border-white/20 object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {trailer.creatorName}
                  </p>
                  <p className="text-xs text-white/70 truncate">
                    {trailer.creatorRole}
                  </p>
                </div>
              </div>
              
              {/* Event Title */}
              <p className="text-sm font-medium text-white/90 line-clamp-2">
                {trailer.eventTitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CreatorTrailers

