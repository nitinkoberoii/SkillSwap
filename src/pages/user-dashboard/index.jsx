import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import WelcomeSection from './components/WelcomeSection';
import SkillSection from './components/SkillSection';
import SearchSection from './components/SearchSection';
import RecentMatches from './components/RecentMatches';

const UserDashboard = () => {
  const [user, setUser] = useState({});
  const [teachingSkills, setTeachingSkills] = useState([]);
  const [learningInterests, setLearningInterests] = useState([]);
  const [recentMatches, setRecentMatches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock user data
  const mockUser = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  };

  // Mock teaching skills data
  const mockTeachingSkills = [
    {
      id: 1,
      name: "JavaScript",
      description: "Modern JavaScript ES6+, async/await, and DOM manipulation. I can help with fundamentals to advanced concepts.",
      level: "Advanced",
      tags: ["frontend", "web-development", "programming"]
    },
    {
      id: 2,
      name: "React",
      description: "Building modern web applications with React hooks, context, and best practices.",
      level: "Expert",
      tags: ["frontend", "javascript", "components"]
    },
    {
      id: 3,
      name: "Photography",
      description: "Portrait and landscape photography, lighting techniques, and photo editing with Lightroom.",
      level: "Intermediate",
      tags: ["creative", "editing", "portraits"]
    }
  ];

  // Mock learning interests data
  const mockLearningInterests = [
    {
      id: 1,
      name: "Python",
      description: "Want to learn Python for data science and machine learning applications.",
      tags: ["programming", "data-science", "backend"]
    },
    {
      id: 2,
      name: "Digital Marketing",
      description: "Interested in learning SEO, social media marketing, and content strategy.",
      tags: ["marketing", "seo", "social-media"]
    }
  ];

  // Mock recent matches data
  const mockRecentMatches = [
    {
      id: 1,
      name: "Michael Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      canTeach: "Python",
      wantsToLearn: "JavaScript",
      matchScore: 95,
      location: "San Francisco, CA",
      lastActive: "2 hours ago"
    },
    {
      id: 2,
      name: "Emma Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      canTeach: "Digital Marketing",
      wantsToLearn: "Photography",
      matchScore: 88,
      location: "Austin, TX",
      lastActive: "1 day ago"
    },
    {
      id: 3,
      name: "David Kim",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      canTeach: "Design",
      wantsToLearn: "React",
      matchScore: 82,
      location: "Seattle, WA",
      lastActive: "3 hours ago"
    }
  ];

  useEffect(() => {
    // Simulate API call
    const loadDashboardData = async () => {
      setIsLoading(true);
      
      // Simulate loading delay
      setTimeout(() => {
        setUser(mockUser);
        setTeachingSkills(mockTeachingSkills);
        setLearningInterests(mockLearningInterests);
        setRecentMatches(mockRecentMatches);
        setIsLoading(false);
      }, 1000);
    };

    loadDashboardData();
  }, []);

  const handleAddTeachingSkill = (skillData) => {
    const newSkill = {
      id: Date.now(),
      ...skillData
    };
    setTeachingSkills(prev => [...prev, newSkill]);
  };

  const handleEditTeachingSkill = (updatedSkill) => {
    setTeachingSkills(prev => 
      prev?.map(skill => skill?.id === updatedSkill?.id ? updatedSkill : skill)
    );
  };

  const handleRemoveTeachingSkill = (skillId) => {
    setTeachingSkills(prev => prev?.filter(skill => skill?.id !== skillId));
  };

  const handleAddLearningInterest = (skillData) => {
    const newSkill = {
      id: Date.now(),
      ...skillData
    };
    setLearningInterests(prev => [...prev, newSkill]);
  };

  const handleEditLearningInterest = (updatedSkill) => {
    setLearningInterests(prev => 
      prev?.map(skill => skill?.id === updatedSkill?.id ? updatedSkill : skill)
    );
  };

  const handleRemoveLearningInterest = (skillId) => {
    setLearningInterests(prev => prev?.filter(skill => skill?.id !== skillId));
  };

  const stats = {
    teachingSkills: teachingSkills?.length,
    learningInterests: learningInterests?.length,
    recentMatches: recentMatches?.length
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse space-y-6">
              <div className="bg-muted rounded-lg h-48"></div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-muted rounded-lg h-96"></div>
                <div className="bg-muted rounded-lg h-96"></div>
              </div>
              <div className="bg-muted rounded-lg h-64"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <WelcomeSection user={user} stats={stats} />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <SkillSection
              title="My Teaching Skills"
              skills={teachingSkills}
              type="teaching"
              onAddSkill={handleAddTeachingSkill}
              onEditSkill={handleEditTeachingSkill}
              onRemoveSkill={handleRemoveTeachingSkill}
            />
            
            <SkillSection
              title="My Learning Interests"
              skills={learningInterests}
              type="learning"
              onAddSkill={handleAddLearningInterest}
              onEditSkill={handleEditLearningInterest}
              onRemoveSkill={handleRemoveLearningInterest}
            />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SearchSection />
            <RecentMatches matches={recentMatches} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;