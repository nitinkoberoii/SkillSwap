import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import MatchCard from './components/MatchCard';
import FilterBar from './components/FilterBar';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import MatchStats from './components/MatchStats';

import Button from '../../components/ui/Button';

const MatchesOverview = () => {
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [filteredMatches, setFilteredMatches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    category: 'all',
    sortBy: 'match_score',
    matchStrength: 'all'
  });

  // Mock data for matches
  const mockMatches = [
    {
      id: 1,
      user1: {
        id: 'user1',
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
        location: 'San Francisco, CA',
        rating: 4.9,
        reviews: 127,
        teachingSkills: ['React', 'JavaScript', 'UI/UX Design', 'Figma'],
        availability: 'Available'
      },
      user2: {
        id: 'user2',
        name: 'Michael Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        location: 'Austin, TX',
        rating: 4.7,
        reviews: 89,
        learningSkills: ['React', 'JavaScript', 'Frontend Development'],
        availability: 'Available'
      },
      matchScore: 95,
      sharedSkills: ['React', 'JavaScript'],
      connectionType: 'mutual',
      category: 'technology',
      createdAt: new Date('2025-01-02')
    },
    {
      id: 2,
      user1: {
        id: 'user3',
        name: 'Emma Thompson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        location: 'New York, NY',
        rating: 4.8,
        reviews: 156,
        teachingSkills: ['Graphic Design', 'Adobe Photoshop', 'Branding', 'Typography'],
        availability: 'Available'
      },
      user2: {
        id: 'user4',
        name: 'David Park',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        location: 'Seattle, WA',
        rating: 4.6,
        reviews: 73,
        learningSkills: ['Graphic Design', 'Adobe Creative Suite', 'Logo Design'],
        availability: 'Available'
      },
      matchScore: 87,
      sharedSkills: ['Graphic Design', 'Adobe Photoshop'],
      connectionType: 'teaching',
      category: 'design',
      createdAt: new Date('2025-01-01')
    },
    {
      id: 3,
      user1: {
        id: 'user5',
        name: 'Lisa Wang',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        location: 'Los Angeles, CA',
        rating: 4.9,
        reviews: 203,
        teachingSkills: ['Digital Marketing', 'SEO', 'Content Strategy', 'Social Media'],
        availability: 'Available'
      },
      user2: {
        id: 'user6',
        name: 'James Wilson',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
        location: 'Chicago, IL',
        rating: 4.5,
        reviews: 92,
        learningSkills: ['Digital Marketing', 'SEO', 'Google Analytics'],
        availability: 'Available'
      },
      matchScore: 82,
      sharedSkills: ['Digital Marketing', 'SEO'],
      connectionType: 'mutual',
      category: 'business',
      createdAt: new Date('2025-01-01')
    },
    {
      id: 4,
      user1: {
        id: 'user7',
        name: 'Carlos Martinez',
        avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150',
        location: 'Miami, FL',
        rating: 4.7,
        reviews: 118,
        teachingSkills: ['Spanish', 'Portuguese', 'Language Teaching', 'Cultural Exchange'],
        availability: 'Available'
      },
      user2: {
        id: 'user8',
        name: 'Anna Kowalski',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
        location: 'Portland, OR',
        rating: 4.8,
        reviews: 67,
        learningSkills: ['Spanish', 'Conversational Spanish', 'Latin Culture'],
        availability: 'Available'
      },
      matchScore: 91,
      sharedSkills: ['Spanish', 'Language Learning'],
      connectionType: 'learning',
      category: 'languages',
      createdAt: new Date('2025-01-02')
    },
    {
      id: 5,
      user1: {
        id: 'user9',
        name: 'Rachel Green',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
        location: 'Denver, CO',
        rating: 4.6,
        reviews: 84,
        teachingSkills: ['Yoga', 'Meditation', 'Wellness Coaching', 'Mindfulness'],
        availability: 'Available'
      },
      user2: {
        id: 'user10',
        name: 'Tom Anderson',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
        location: 'Phoenix, AZ',
        rating: 4.4,
        reviews: 56,
        learningSkills: ['Yoga', 'Meditation', 'Stress Management'],
        availability: 'Available'
      },
      matchScore: 78,
      sharedSkills: ['Yoga', 'Meditation'],
      connectionType: 'mutual',
      category: 'fitness',
      createdAt: new Date('2025-01-01')
    }
  ];

  // Mock statistics
  const mockStats = {
    totalMatches: mockMatches?.length,
    mutualMatches: mockMatches?.filter(m => m?.connectionType === 'mutual')?.length,
    teachingOpportunities: mockMatches?.filter(m => m?.connectionType === 'teaching')?.length,
    learningOpportunities: mockMatches?.filter(m => m?.connectionType === 'learning')?.length,
    averageMatchScore: Math.round(mockMatches?.reduce((acc, m) => acc + m?.matchScore, 0) / mockMatches?.length),
    newMatchesToday: mockMatches?.filter(m => {
      const today = new Date();
      const matchDate = new Date(m.createdAt);
      return matchDate?.toDateString() === today?.toDateString();
    })?.length
  };

  // Simulate loading
  useEffect(() => {
    const loadMatches = async () => {
      setIsLoading(true);
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        setMatches(mockMatches);
        setFilteredMatches(mockMatches);
        setError(null);
      } catch (err) {
        setError('Failed to load matches');
      } finally {
        setIsLoading(false);
      }
    };

    loadMatches();
  }, []);

  // Filter and sort matches
  useEffect(() => {
    let filtered = [...matches];

    // Filter by category
    if (filters?.category !== 'all') {
      filtered = filtered?.filter(match => match?.category === filters?.category);
    }

    // Filter by match strength
    if (filters?.matchStrength !== 'all') {
      switch (filters?.matchStrength) {
        case 'excellent':
          filtered = filtered?.filter(match => match?.matchScore >= 90);
          break;
        case 'good':
          filtered = filtered?.filter(match => match?.matchScore >= 70 && match?.matchScore < 90);
          break;
        case 'fair':
          filtered = filtered?.filter(match => match?.matchScore >= 50 && match?.matchScore < 70);
          break;
      }
    }

    // Sort matches
    switch (filters?.sortBy) {
      case 'match_score':
        filtered?.sort((a, b) => b?.matchScore - a?.matchScore);
        break;
      case 'recent':
        filtered?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'rating':
        filtered?.sort((a, b) => (b?.user1?.rating + b?.user2?.rating) - (a?.user1?.rating + a?.user2?.rating));
        break;
      case 'activity':
        // Sort by availability and recent activity (mock)
        filtered?.sort((a, b) => b?.matchScore - a?.matchScore);
        break;
    }

    setFilteredMatches(filtered);
  }, [matches, filters]);

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'refresh') {
      // Refresh matches
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
      return;
    }

    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      category: 'all',
      sortBy: 'match_score',
      matchStrength: 'all'
    });
  };

  const handleConnect = (match) => {
    // Mock connection logic
    console.log('Connecting with match:', match);
    // In a real app, this would initiate a connection request
  };

  const handleViewProfile = (user1Id, user2Id) => {
    // Navigate to profile view or open modal
    console.log('Viewing profiles:', user1Id, user2Id);
  };

  const handleRetry = () => {
    setError(null);
    setIsLoading(true);
    setTimeout(() => {
      setMatches(mockMatches);
      setFilteredMatches(mockMatches);
      setIsLoading(false);
    }, 1000);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <EmptyState type="loading-error" onAction={handleRetry} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Your Skill Matches
              </h1>
              <p className="text-muted-foreground">
                Discover perfect learning partnerships based on complementary skills
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Button
                variant="outline"
                onClick={() => navigate('/skill-search-results')}
                iconName="Search"
                iconPosition="left"
              >
                Find More Skills
              </Button>
            </div>
          </div>

          {isLoading ? (
            <LoadingState message="Analyzing your skills and finding perfect matches..." />
          ) : (
            <>
              {/* Statistics */}
              <MatchStats stats={mockStats} />

              {/* Filter Bar */}
              <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
                matchCount={filteredMatches?.length}
                isLoading={isLoading}
              />

              {/* Matches List */}
              {filteredMatches?.length === 0 ? (
                <EmptyState 
                  type={matches?.length === 0 ? 'first-time' : 'no-matches'} 
                  onAction={handleClearFilters}
                />
              ) : (
                <div className="space-y-6">
                  {filteredMatches?.map((match) => (
                    <MatchCard
                      key={match?.id}
                      match={match}
                      onConnect={handleConnect}
                      onViewProfile={handleViewProfile}
                    />
                  ))}
                </div>
              )}

              {/* Load More Button */}
              {filteredMatches?.length > 0 && filteredMatches?.length >= 10 && (
                <div className="text-center mt-8">
                  <Button
                    variant="outline"
                    iconName="ChevronDown"
                    iconPosition="right"
                  >
                    Load More Matches
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default MatchesOverview;