function DiscoverCard({ space }) {
  return (
    <div
      className={`group relative bg-dark-bg2 border ${space.borderColor} rounded-xl p-6 hover:bg-white/[0.03] transition-all duration-200 cursor-pointer min-w-[320px] flex-shrink-0`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${space.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl`}></div>
      <div className="relative z-10">
        <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-white transition-colors">
          {space.title}
        </h3>
        <p className="text-sm text-gray-400 mb-4 leading-relaxed">
          {space.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {space.eventCount} sessions
          </span>
          <span className="px-3 py-1.5 bg-white/10 text-white text-xs font-medium rounded-lg border border-white/10 group-hover:bg-white/15 group-hover:border-white/20 transition-colors">
            View Sessions →
          </span>
        </div>
      </div>
    </div>
  )
}

export default DiscoverCard

