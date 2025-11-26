import { useState } from 'react'
import AITypingIndicator from '../components/AITypingIndicator'
import AIWeeklySection from '../components/AIWeeklySection'
import AIEventMiniCard from '../components/AIEventMiniCard'
import { generateLearningPath, getRecommendedEvents, sampleGoals } from '../data/aiPlannerMockData'

function AIGoalPlanner() {
  const [goal, setGoal] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [learningPath, setLearningPath] = useState(null)
  const [recommendedEvents, setRecommendedEvents] = useState(null)
  const [inputFocused, setInputFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!goal.trim()) return

    setIsGenerating(true)
    setLearningPath(null)
    setRecommendedEvents(null)

    // Simulate AI processing delay
    setTimeout(() => {
      const path = generateLearningPath(goal)
      const recommended = getRecommendedEvents(goal)
      setLearningPath(path)
      setRecommendedEvents(recommended)
      setIsGenerating(false)
    }, 2000)
  }

  const handleSampleGoal = (sampleGoal) => {
    setGoal(sampleGoal)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-3">AI Goal Planner</h1>
        <p className="text-gray-400 text-lg">
          Get a personalized learning path tailored to your goals
        </p>
      </div>

      {/* AI Prompt Input Area */}
      <div className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div
            className={`relative transition-all duration-200 ${
              inputFocused
                ? 'ring-2 ring-white/20 rounded-2xl'
                : 'rounded-2xl border border-white/[0.08]'
            }`}
          >
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
              placeholder="Describe your goal… e.g. 'I want to learn AI for marketing'"
              className="w-full px-6 py-4 bg-dark-bg2/50 border-0 rounded-2xl text-[#eaeaea] placeholder:text-gray-500 focus:outline-none focus:ring-0 resize-none min-h-[120px] text-lg"
              rows={3}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">
              WebiBook AI will build your personalized live learning plan.
            </p>
            <button
              type="submit"
              disabled={!goal.trim() || isGenerating}
              className="px-6 py-3 bg-white text-dark-bg font-semibold rounded-xl hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? 'Generating…' : 'Generate Plan'}
            </button>
          </div>
        </form>

        {/* Sample Goals */}
        {!learningPath && !isGenerating && (
          <div className="space-y-2">
            <p className="text-sm text-gray-500">Try a sample goal:</p>
            <div className="flex flex-wrap gap-2">
              {sampleGoals.map((sampleGoal, index) => (
                <button
                  key={index}
                  onClick={() => handleSampleGoal(sampleGoal)}
                  className="px-4 py-2 text-sm text-gray-400 bg-dark-bg2 border border-white/[0.08] rounded-lg hover:border-white/[0.12] hover:text-white transition-colors"
                >
                  {sampleGoal}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* AI Thinking State */}
      {isGenerating && (
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>
          <div className="relative bg-dark-bg2 border border-white/[0.08] rounded-2xl p-8">
            <AITypingIndicator />
          </div>
        </div>
      )}

      {/* Personalized Learning Path Output */}
      {learningPath && !isGenerating && (
        <div className="space-y-8 animate-fade-in">
          {/* Top Section */}
          <div className="text-center space-y-2 pb-8 border-b border-white/[0.08]">
            <h2 className="text-3xl font-bold text-white">Your Personalized Learning Path</h2>
            <p className="text-gray-400">
              Based on your goal: <span className="text-white font-medium">"{learningPath.goal}"</span>
            </p>
          </div>

          {/* Weekly Sections */}
          <div className="space-y-12">
            {learningPath.weeks.map((week, index) => (
              <AIWeeklySection key={week.weekNumber} week={week} index={index} />
            ))}
          </div>
        </div>
      )}

      {/* Suggested Add-ons Section */}
      {recommendedEvents && !isGenerating && (
        <section className="pt-8 border-t border-white/[0.08] animate-fade-in">
          <h2 className="text-2xl font-bold text-white mb-6">You may also like</h2>
          <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
            {recommendedEvents.map((event) => (
              <div key={event.id} className="flex-shrink-0 w-[320px]">
                <AIEventMiniCard event={event} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default AIGoalPlanner

