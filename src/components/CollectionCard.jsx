function CollectionCard({ collection }) {
  return (
    <div className="group bg-dark-bg2 border border-white/[0.08] rounded-xl p-4 hover:border-white/[0.12] hover:bg-white/[0.03] transition-all duration-200 cursor-pointer min-w-[200px] flex-shrink-0">
      <div className="flex items-start space-x-3">
        <div className="text-2xl">{collection.icon}</div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-white mb-1 truncate group-hover:text-white transition-colors">
            {collection.name}
          </h4>
          <p className="text-xs text-gray-500">
            {collection.count} events
          </p>
        </div>
      </div>
    </div>
  )
}

export default CollectionCard

