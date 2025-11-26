import { useState } from 'react'
import { personas } from '../data/personaData'

function PersonaSelector() {
  const [selectedPersona, setSelectedPersona] = useState(null)

  const handlePersonaClick = (persona) => {
    if (selectedPersona === persona.id) {
      setSelectedPersona(null)
    } else {
      setSelectedPersona(persona.id)
    }
    // Placeholder handler
    console.log('Selected persona:', persona.label)
  }

  return (
    <div className="w-full py-6 border-b border-white/5">
      <h3 className="text-white/90 text-xl font-semibold mb-2">Who Are You Today?</h3>
      <p className="text-white/50 text-sm mb-4">Choose the persona that fits your learning goals.</p>
      
      {/* Mobile: Horizontal Scroll */}
      <div className="flex md:hidden space-x-3 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 -mx-4 px-4">
        {personas.map((persona) => (
          <button
            key={persona.id}
            onClick={() => handlePersonaClick(persona)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[15px] cursor-pointer transition-all duration-200 whitespace-nowrap flex-shrink-0 snap-start ${
              selectedPersona === persona.id
                ? 'bg-white/10 border-white/20 text-white shadow-[0_0_12px_rgba(255,255,255,0.08)]'
                : 'border-white/10 bg-black/20 text-white/80 hover:bg-white/5 hover:text-white hover:shadow-[0_0_12px_rgba(255,255,255,0.08)] hover:translate-x-[2px]'
            }`}
          >
            <span>{persona.icon}</span>
            <span>{persona.label}</span>
          </button>
        ))}
      </div>

      {/* Desktop: Wrapping Flex */}
      <div className="hidden md:flex flex-wrap gap-3">
        {personas.map((persona) => (
          <button
            key={persona.id}
            onClick={() => handlePersonaClick(persona)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[15px] cursor-pointer transition-all duration-200 whitespace-nowrap ${
              selectedPersona === persona.id
                ? 'bg-white/10 border-white/20 text-white shadow-[0_0_12px_rgba(255,255,255,0.08)]'
                : 'border-white/10 bg-black/20 text-white/80 hover:bg-white/5 hover:text-white hover:shadow-[0_0_12px_rgba(255,255,255,0.08)] hover:translate-x-[2px]'
            }`}
          >
            <span>{persona.icon}</span>
            <span>{persona.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default PersonaSelector

