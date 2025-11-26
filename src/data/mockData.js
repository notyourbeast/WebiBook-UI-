export const mockEvents = [
  {
    id: 1,
    title: "Advanced React Patterns Workshop",
    host: {
      name: "Sarah Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      followers: 12500
    },
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
    time: "2024-01-15T14:00:00Z",
    duration: 90,
    platform: "Zoom",
    tags: ["trending", "intermediate", "free"],
    description: "Deep dive into advanced React patterns including render props, compound components, and hooks optimization.",
    attendees: 234,
    isLive: false
  },
  {
    id: 2,
    title: "Live Coding: Building a Full-Stack App",
    host: {
      name: "Marcus Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
      followers: 8900
    },
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
    time: "2024-01-15T16:30:00Z",
    duration: 120,
    platform: "Google Meet",
    tags: ["beginner", "free", "live-coding"],
    description: "Watch me build a complete full-stack application from scratch in real-time.",
    attendees: 567,
    isLive: true
  },
  {
    id: 3,
    title: "AI & Machine Learning Fundamentals",
    host: {
      name: "Dr. Emily Rodriguez",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      followers: 23400
    },
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    time: "2024-01-16T10:00:00Z",
    duration: 60,
    platform: "Zoom",
    tags: ["beginner", "paid", "ai"],
    description: "Introduction to AI and ML concepts for beginners. No prior experience needed.",
    attendees: 1234,
    isLive: false
  },
  {
    id: 4,
    title: "Design Systems in 2024",
    host: {
      name: "Alex Kim",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      followers: 15600
    },
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop",
    time: "2024-01-16T15:00:00Z",
    duration: 75,
    platform: "Zoom",
    tags: ["trending", "intermediate", "free"],
    description: "Learn how to build scalable design systems that work across teams and products.",
    attendees: 890,
    isLive: false
  },
  {
    id: 5,
    title: "TypeScript Masterclass",
    host: {
      name: "David Park",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      followers: 18900
    },
    thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
    time: "2024-01-17T11:00:00Z",
    duration: 90,
    platform: "Google Meet",
    tags: ["intermediate", "paid", "typescript"],
    description: "Master TypeScript from basics to advanced patterns used in production.",
    attendees: 445,
    isLive: false
  },
  {
    id: 6,
    title: "Web3 Development Workshop",
    host: {
      name: "Jordan Lee",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan",
      followers: 11200
    },
    thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop",
    time: "2024-01-17T18:00:00Z",
    duration: 120,
    platform: "Zoom",
    tags: ["trending", "advanced", "free"],
    description: "Build your first dApp and understand the fundamentals of blockchain development.",
    attendees: 678,
    isLive: false
  },
  {
    id: 7,
    title: "UI/UX Design Critique Session",
    host: {
      name: "Maya Patel",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maya",
      followers: 9800
    },
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop",
    time: "2024-01-18T13:00:00Z",
    duration: 60,
    platform: "Google Meet",
    tags: ["beginner", "free", "design"],
    description: "Get your designs reviewed by industry professionals in this interactive session.",
    attendees: 234,
    isLive: false
  },
  {
    id: 8,
    title: "Performance Optimization Deep Dive",
    host: {
      name: "Ryan Thompson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan",
      followers: 14500
    },
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
    time: "2024-01-18T16:00:00Z",
    duration: 90,
    platform: "Zoom",
    tags: ["advanced", "paid", "performance"],
    description: "Learn advanced techniques for optimizing web applications for speed and efficiency.",
    attendees: 345,
    isLive: false
  }
];

export const mockCategories = [
  { id: 1, name: "Web Development", icon: "💻", count: 234 },
  { id: 2, name: "AI & Machine Learning", icon: "🤖", count: 189 },
  { id: 3, name: "Design", icon: "🎨", count: 156 },
  { id: 4, name: "Data Science", icon: "📊", count: 142 },
  { id: 5, name: "Mobile Development", icon: "📱", count: 98 },
  { id: 6, name: "DevOps", icon: "⚙️", count: 87 },
  { id: 7, name: "Blockchain", icon: "⛓️", count: 76 },
  { id: 8, name: "Cybersecurity", icon: "🔒", count: 65 }
];

export const mockCreators = [
  {
    id: 1,
    name: "Sarah Chen",
    username: "@sarahchen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    banner: "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=400&fit=crop",
    followers: 12500,
    sessionsHosted: 45,
    rating: 4.9,
    bio: "Senior React developer and educator. Passionate about teaching modern web development.",
    upcomingEvents: [mockEvents[0]],
    pastEvents: [mockEvents[1], mockEvents[2]]
  }
];

