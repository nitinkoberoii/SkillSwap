import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import LoadingSkeleton from './components/LoadingSkeleton';
import EmptyState from './components/EmptyState';
import Pagination from './components/Pagination';
import Icon from '../../components/AppIcon';

const SkillSearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState(searchParams?.get('q') || '');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const resultsPerPage = 10;

  // Mock data for search results
  const mockUsers = [
    {
      id: 1,
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      location: "San Francisco, CA",
      rating: 4.9,
      completedExchanges: 23,
      teachingSkills: ["JavaScript", "React", "Node.js", "TypeScript"],
      learningSkills: ["Python", "Machine Learning", "Data Science"],
      bio: "Full-stack developer with 5 years of experience. Love teaching web development and helping others build their first applications.",
      lastActive: "2 hours ago",
      timezone: "PST",
      mutualMatch: true
    },
    {
      id: 2,
      name: "Marcus Johnson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      location: "New York, NY",
      rating: 4.8,
      completedExchanges: 31,
      teachingSkills: ["Photography", "Photoshop", "Lightroom", "Portrait Photography"],
      learningSkills: ["Video Editing", "Motion Graphics", "JavaScript"],
      bio: "Professional photographer specializing in portraits and events. Always excited to share photography techniques with beginners.",
      lastActive: "1 day ago",
      timezone: "EST",
      mutualMatch: false
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      location: "Austin, TX",
      rating: 4.7,
      completedExchanges: 18,
      teachingSkills: ["Spanish", "Guitar", "Music Theory", "Songwriting"],
      learningSkills: ["Piano", "French", "JavaScript", "Web Design"],
      bio: "Native Spanish speaker and musician. I love helping people learn languages through music and cultural exchange.",
      lastActive: "3 hours ago",
      timezone: "CST",
      mutualMatch: true
    },
    {
      id: 4,
      name: "David Kim",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      location: "Seattle, WA",
      rating: 4.9,
      completedExchanges: 42,
      teachingSkills: ["Python", "Machine Learning", "Data Analysis", "JavaScript"],
      learningSkills: ["UI/UX Design", "Photography", "German"],
      bio: "Data scientist passionate about AI and machine learning. Enjoy breaking down complex concepts into digestible lessons.",
      lastActive: "5 hours ago",
      timezone: "PST",
      mutualMatch: false
    },
    {
      id: 5,
      name: "Priya Patel",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      location: "Chicago, IL",
      rating: 4.8,
      completedExchanges: 27,
      teachingSkills: ["Yoga", "Meditation", "Cooking", "Hindi"],
      learningSkills: ["JavaScript", "Digital Marketing", "Photography"],
      bio: "Certified yoga instructor and passionate cook. Love sharing wellness practices and traditional Indian recipes.",
      lastActive: "1 hour ago",
      timezone: "CST",
      mutualMatch: false
    },
    {
      id: 6,
      name: "Alex Thompson",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      location: "Denver, CO",
      rating: 4.6,
      completedExchanges: 15,
      teachingSkills: ["Marketing", "Public Speaking", "JavaScript", "SEO"],
      learningSkills: ["Graphic Design", "Video Production", "Spanish"],
      bio: "Digital marketing specialist with expertise in growth strategies. Always eager to help others build their online presence.",
      lastActive: "4 hours ago",
      timezone: "MST",
      mutualMatch: true
    }
  ];

  // Simulate search functionality
  const performSearch = (query) => {
    setIsLoading(true);
    
    setTimeout(() => {
      if (!query?.trim()) {
        setSearchResults([]);
        setTotalResults(0);
      } else {
        const filtered = mockUsers?.filter(user =>
          user?.teachingSkills?.some(skill =>
            skill?.toLowerCase()?.includes(query?.toLowerCase())
          ) ||
          user?.name?.toLowerCase()?.includes(query?.toLowerCase()) ||
          user?.bio?.toLowerCase()?.includes(query?.toLowerCase())
        );
        
        // Sort by mutual matches first, then by rating
        const sorted = filtered?.sort((a, b) => {
          if (a?.mutualMatch && !b?.mutualMatch) return -1;
          if (!a?.mutualMatch && b?.mutualMatch) return 1;
          return b?.rating - a?.rating;
        });
        
        setSearchResults(sorted);
        setTotalResults(sorted?.length);
      }
      
      setIsLoading(false);
      setCurrentPage(1);
    }, 1000);
  };

  // Handle search query changes
  const handleSearchChange = (query) => {
    setSearchQuery(query);
    if (query?.trim()) {
      setSearchParams({ q: query });
    } else {
      setSearchParams({});
    }
  };

  // Handle search execution
  const handleSearch = (query) => {
    performSearch(query);
  };

  // Handle user connection
  const handleConnect = (userId, userName) => {
    // In a real app, this would send a connection request
    alert(`Connection request sent to ${userName}!`);
  };

  // Handle pagination
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Get paginated results
  const getPaginatedResults = () => {
    const startIndex = (currentPage - 1) * resultsPerPage;
    const endIndex = startIndex + resultsPerPage;
    return searchResults?.slice(startIndex, endIndex);
  };

  // Load initial search if query exists in URL
  useEffect(() => {
    const query = searchParams?.get('q');
    if (query) {
      setSearchQuery(query);
      performSearch(query);
    }
  }, []);

  const totalPages = Math.ceil(totalResults / resultsPerPage);
  const paginatedResults = getPaginatedResults();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Search" size={20} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Skill Search</h1>
                <p className="text-muted-foreground">Find amazing teachers for the skills you want to learn</p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onSearch={handleSearch}
            resultsCount={totalResults}
            isLoading={isLoading}
          />

          {/* Results Section */}
          <div className="space-y-6">
            {isLoading ? (
              <LoadingSkeleton />
            ) : searchResults?.length === 0 ? (
              <EmptyState 
                searchQuery={searchQuery}
                onNewSearch={handleSearch}
              />
            ) : (
              <>
                {/* Results Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon name="Users" size={20} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Showing {((currentPage - 1) * resultsPerPage) + 1}-{Math.min(currentPage * resultsPerPage, totalResults)} of {totalResults} results
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon name="Heart" size={16} className="text-success" />
                    <span>Mutual matches shown first</span>
                  </div>
                </div>

                {/* User Cards */}
                <div className="space-y-6">
                  {paginatedResults?.map((user) => (
                    <UserCard
                      key={user?.id}
                      user={user}
                      searchQuery={searchQuery}
                      onConnect={handleConnect}
                    />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalResults={totalResults}
                  resultsPerPage={resultsPerPage}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>

          {/* Quick Actions */}
          {!isLoading && searchResults?.length > 0 && (
            <div className="mt-12 p-6 bg-card border border-border rounded-lg">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => navigate('/matches-overview')}
                  className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors duration-200"
                >
                  <Icon name="Heart" size={20} className="text-success" />
                  <div className="text-left">
                    <div className="font-medium text-foreground">View All Matches</div>
                    <div className="text-sm text-muted-foreground">See mutual skill matches</div>
                  </div>
                </button>
                
                <button
                  onClick={() => navigate('/profile-management')}
                  className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors duration-200"
                >
                  <Icon name="Settings" size={20} className="text-primary" />
                  <div className="text-left">
                    <div className="font-medium text-foreground">Update Profile</div>
                    <div className="text-sm text-muted-foreground">Add more skills</div>
                  </div>
                </button>
                
                <button
                  onClick={() => navigate('/user-dashboard')}
                  className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors duration-200"
                >
                  <Icon name="Home" size={20} className="text-secondary" />
                  <div className="text-left">
                    <div className="font-medium text-foreground">Back to Dashboard</div>
                    <div className="text-sm text-muted-foreground">Return to main page</div>
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SkillSearchResults;