import AIEventMiniCard from './AIEventMiniCard'

function AIWeeklySection({ week, index }) {
  return (
    <div className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <span className="text-white font-bold text-lg">{week.weekNumber}</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Week {week.weekNumber}</h3>
            <p className="text-sm text-gray-400">{week.title}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 ml-0 md:ml-14">
        {week.events.map((event) => (
          <AIEventMiniCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  )
}

export default AIWeeklySection

