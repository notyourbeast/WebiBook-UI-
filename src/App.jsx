import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import EventPage from './pages/EventPage'
import Explore from './pages/Explore'
import LiveNow from './pages/LiveNow'
import CreatorProfile from './pages/CreatorProfile'
import DiscoverSpace from './pages/DiscoverSpace'
import AIGoalPlanner from './pages/AIGoalPlanner'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="event/:id" element={<EventPage />} />
          <Route path="explore" element={<Explore />} />
          <Route path="live" element={<LiveNow />} />
          <Route path="discover" element={<DiscoverSpace />} />
          <Route path="ai-planner" element={<AIGoalPlanner />} />
          <Route path="creator/:username" element={<CreatorProfile />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App

