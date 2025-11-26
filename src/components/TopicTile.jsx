function TopicTile({ topic }) {
  const getColorClasses = (color) => {
    const colors = {
      purple: "border-purple-500/30 hover:bg-purple-500/10",
      pink: "border-pink-500/30 hover:bg-pink-500/10",
      blue: "border-blue-500/30 hover:bg-blue-500/10",
      orange: "border-orange-500/30 hover:bg-orange-500/10",
      green: "border-green-500/30 hover:bg-green-500/10",
      yellow: "border-yellow-500/30 hover:bg-yellow-500/10",
      cyan: "border-cyan-500/30 hover:bg-cyan-500/10",
      indigo: "border-indigo-500/30 hover:bg-indigo-500/10",
      red: "border-red-500/30 hover:bg-red-500/10",
      emerald: "border-emerald-500/30 hover:bg-emerald-500/10",
      amber: "border-amber-500/30 hover:bg-amber-500/10",
      rose: "border-rose-500/30 hover:bg-rose-500/10"
    }
    return colors[color] || "border-white/[0.08] hover:bg-white/[0.03]"
  }

  return (
    <div
      className={`group bg-dark-bg2 border ${getColorClasses(topic.color)} rounded-xl p-5 cursor-pointer transition-all duration-200 hover:scale-[1.02]`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="text-3xl">{topic.icon}</div>
        <span className="text-xs text-gray-500">{topic.count}</span>
      </div>
      <h3 className="text-base font-semibold text-white group-hover:text-white transition-colors">
        {topic.name}
      </h3>
    </div>
  )
}

export default TopicTile

