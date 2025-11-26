export const sampleGoals = [
  "I want to become a freelancer in 30 days",
  "I want to learn AI for marketing",
  "I want to switch to a career in design",
  "I want to master React in 4 weeks"
];

export const generateLearningPath = (goal) => {
  // Mock learning paths based on goal keywords
  const goalLower = goal.toLowerCase();
  
  if (goalLower.includes('freelanc') || goalLower.includes('freelance')) {
    return {
      goal: goal,
      weeks: [
        {
          weekNumber: 1,
          title: "Foundation & Setup",
          events: [
            {
              id: 101,
              title: "Freelancing Fundamentals",
              description: "Learn the basics of freelancing, setting up your business, and finding your first clients",
              date: "2024-01-15T10:00:00Z",
              duration: 60,
              tags: ["beginner", "free", "business"],
              thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
              host: { name: "Sarah Chen", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" }
            },
            {
              id: 102,
              title: "Building Your Portfolio",
              description: "Create a standout portfolio that attracts clients and showcases your skills effectively",
              date: "2024-01-17T14:00:00Z",
              duration: 75,
              tags: ["beginner", "free", "portfolio"],
              thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
              host: { name: "Alex Kim", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" }
            },
            {
              id: 103,
              title: "Pricing & Contracts",
              description: "Master the art of pricing your services and creating professional contracts",
              date: "2024-01-19T16:00:00Z",
              duration: 60,
              tags: ["intermediate", "free", "business"],
              thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
              host: { name: "Marcus Johnson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" }
            }
          ]
        },
        {
          weekNumber: 2,
          title: "Client Acquisition",
          events: [
            {
              id: 104,
              title: "Finding Your First Clients",
              description: "Strategies for landing your first freelance projects and building client relationships",
              date: "2024-01-22T11:00:00Z",
              duration: 90,
              tags: ["beginner", "free", "networking"],
              thumbnail: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop",
              host: { name: "Emily Rodriguez", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily" }
            },
            {
              id: 105,
              title: "Proposal Writing Masterclass",
              description: "Write winning proposals that convert prospects into paying clients",
              date: "2024-01-24T15:00:00Z",
              duration: 75,
              tags: ["intermediate", "paid", "writing"],
              thumbnail: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=300&fit=crop",
              host: { name: "David Park", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David" }
            }
          ]
        },
        {
          weekNumber: 3,
          title: "Operations & Growth",
          events: [
            {
              id: 106,
              title: "Time Management for Freelancers",
              description: "Balance multiple projects and maintain work-life harmony",
              date: "2024-01-29T10:00:00Z",
              duration: 60,
              tags: ["intermediate", "free", "productivity"],
              thumbnail: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop",
              host: { name: "Ryan Thompson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan" }
            },
            {
              id: 107,
              title: "Scaling Your Freelance Business",
              description: "Move from solo freelancer to agency owner or high-value consultant",
              date: "2024-01-31T14:00:00Z",
              duration: 90,
              tags: ["advanced", "paid", "business"],
              thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
              host: { name: "Jordan Lee", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan" }
            }
          ]
        },
        {
          weekNumber: 4,
          title: "Advanced Strategies",
          events: [
            {
              id: 108,
              title: "Building Recurring Revenue",
              description: "Create retainer agreements and subscription-based service models",
              date: "2024-02-05T11:00:00Z",
              duration: 75,
              tags: ["advanced", "paid", "business"],
              thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop",
              host: { name: "Maya Patel", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maya" }
            },
            {
              id: 109,
              title: "Freelancer Success Stories",
              description: "Learn from successful freelancers who've built thriving businesses",
              date: "2024-02-07T16:00:00Z",
              duration: 60,
              tags: ["intermediate", "free", "inspiration"],
              thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
              host: { name: "Sarah Chen", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" }
            }
          ]
        }
      ]
    };
  } else if (goalLower.includes('ai') && goalLower.includes('market')) {
    return {
      goal: goal,
      weeks: [
        {
          weekNumber: 1,
          title: "AI Marketing Fundamentals",
          events: [
            {
              id: 201,
              title: "Introduction to AI in Marketing",
              description: "Understand how AI is transforming modern marketing strategies",
              date: "2024-01-15T10:00:00Z",
              duration: 60,
              tags: ["beginner", "free", "ai"],
              thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop",
              host: { name: "Dr. Emily Rodriguez", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily" }
            },
            {
              id: 202,
              title: "AI Tools for Content Creation",
              description: "Master AI-powered tools for creating marketing content at scale",
              date: "2024-01-17T14:00:00Z",
              duration: 90,
              tags: ["beginner", "free", "ai"],
              thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop",
              host: { name: "Alex Kim", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" }
            }
          ]
        },
        {
          weekNumber: 2,
          title: "Advanced AI Marketing",
          events: [
            {
              id: 203,
              title: "AI-Powered Analytics",
              description: "Leverage AI to analyze marketing data and optimize campaigns",
              date: "2024-01-22T11:00:00Z",
              duration: 75,
              tags: ["intermediate", "paid", "ai"],
              thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
              host: { name: "Marcus Johnson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" }
            },
            {
              id: 204,
              title: "ChatGPT for Marketing",
              description: "Use ChatGPT and similar tools to enhance your marketing workflow",
              date: "2024-01-24T15:00:00Z",
              duration: 90,
              tags: ["intermediate", "free", "ai"],
              thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop",
              host: { name: "David Park", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David" }
            }
          ]
        },
        {
          weekNumber: 3,
          title: "Implementation & Strategy",
          events: [
            {
              id: 205,
              title: "Building AI Marketing Campaigns",
              description: "Create end-to-end marketing campaigns powered by AI",
              date: "2024-01-29T10:00:00Z",
              duration: 90,
              tags: ["advanced", "paid", "ai"],
              thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
              host: { name: "Ryan Thompson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan" }
            }
          ]
        },
        {
          weekNumber: 4,
          title: "Mastery & Optimization",
          events: [
            {
              id: 206,
              title: "AI Marketing Automation",
              description: "Automate your marketing workflows with AI for maximum efficiency",
              date: "2024-02-05T11:00:00Z",
              duration: 75,
              tags: ["advanced", "paid", "ai"],
              thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop",
              host: { name: "Jordan Lee", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan" }
            }
          ]
        }
      ]
    };
  } else {
    // Default learning path
    return {
      goal: goal,
      weeks: [
        {
          weekNumber: 1,
          title: "Getting Started",
          events: [
            {
              id: 301,
              title: "Introduction to Your Goal",
              description: "Foundation session to understand the basics and set expectations",
              date: "2024-01-15T10:00:00Z",
              duration: 60,
              tags: ["beginner", "free"],
              thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
              host: { name: "Sarah Chen", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" }
            },
            {
              id: 302,
              title: "Essential Skills Workshop",
              description: "Learn the core skills needed to achieve your goal",
              date: "2024-01-17T14:00:00Z",
              duration: 90,
              tags: ["beginner", "free"],
              thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
              host: { name: "Alex Kim", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" }
            }
          ]
        },
        {
          weekNumber: 2,
          title: "Building Skills",
          events: [
            {
              id: 303,
              title: "Intermediate Techniques",
              description: "Dive deeper into advanced concepts and techniques",
              date: "2024-01-22T11:00:00Z",
              duration: 75,
              tags: ["intermediate", "free"],
              thumbnail: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop",
              host: { name: "Marcus Johnson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" }
            }
          ]
        },
        {
          weekNumber: 3,
          title: "Advanced Practice",
          events: [
            {
              id: 304,
              title: "Advanced Strategies",
              description: "Master advanced strategies and best practices",
              date: "2024-01-29T10:00:00Z",
              duration: 90,
              tags: ["advanced", "paid"],
              thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
              host: { name: "Ryan Thompson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan" }
            }
          ]
        },
        {
          weekNumber: 4,
          title: "Mastery & Application",
          events: [
            {
              id: 305,
              title: "Real-World Application",
              description: "Apply everything you've learned in practical scenarios",
              date: "2024-02-05T11:00:00Z",
              duration: 75,
              tags: ["advanced", "paid"],
              thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop",
              host: { name: "Jordan Lee", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan" }
            }
          ]
        }
      ]
    };
  }
};

export const getRecommendedEvents = (goal) => {
  return [
    {
      id: 401,
      title: "Advanced Goal Setting Workshop",
      description: "Set and achieve ambitious goals with proven frameworks",
      date: "2024-01-20T10:00:00Z",
      duration: 60,
      tags: ["intermediate", "free", "productivity"],
      thumbnail: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop",
      host: { name: "Maya Patel", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maya" }
    },
    {
      id: 402,
      title: "Building Your Learning System",
      description: "Create a personalized system for continuous learning",
      date: "2024-01-25T14:00:00Z",
      duration: 75,
      tags: ["beginner", "free", "productivity"],
      thumbnail: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=300&fit=crop",
      host: { name: "David Park", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David" }
    },
    {
      id: 403,
      title: "Accountability & Progress Tracking",
      description: "Stay motivated and track your progress effectively",
      date: "2024-01-30T16:00:00Z",
      duration: 60,
      tags: ["intermediate", "free", "productivity"],
      thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
      host: { name: "Sarah Chen", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" }
    }
  ];
};

