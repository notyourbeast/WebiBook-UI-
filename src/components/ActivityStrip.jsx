import { activityMessages } from '../data/activityData'

function ActivityStrip() {
  // Duplicate messages for seamless loop
  const duplicatedMessages = [...activityMessages, ...activityMessages]

  return (
    <div className="relative w-full h-[40px] overflow-hidden bg-[#0f0f11] border-t border-b border-white/[0.06]">
      <div className="absolute inset-0 flex items-center">
        <div className="flex animate-marquee whitespace-nowrap">
          {duplicatedMessages.map((message, index) => (
            <div
              key={index}
              className="flex items-center px-8 text-sm text-[#e0e0e0]"
            >
              <span>{message}</span>
              <span className="mx-8 text-white/20">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ActivityStrip

