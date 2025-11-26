function AITypingIndicator({ message = "Analyzing your goal…" }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      <div className="flex space-x-2">
        <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
      </div>
      <p className="text-sm text-gray-400">{message}</p>
    </div>
  )
}

export default AITypingIndicator

