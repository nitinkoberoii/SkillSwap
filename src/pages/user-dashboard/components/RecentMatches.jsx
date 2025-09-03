import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const RecentMatches = ({ matches }) => {
  const getSkillIcon = (skillName) => {
    const iconMap = {
      'JavaScript': 'Code',
      'Python': 'Terminal',
      'React': 'Zap',
      'Design': 'Palette',
      'Photography': 'Camera',
      'Writing': 'PenTool',
      'Marketing': 'TrendingUp',
      'Cooking': 'ChefHat',
      'Music': 'Music',
      'Language': 'MessageCircle',
      'Fitness': 'Dumbbell',
      'Art': 'Brush'
    };
    return iconMap?.[skillName] || 'Star';
  };

  const getMatchScore = (score) => {
    if (score >= 90) return { color: 'text-success', bg: 'bg-success/10', label: 'Excellent' };
    if (score >= 75) return { color: 'text-primary', bg: 'bg-primary/10', label: 'Great' };
    if (score >= 60) return { color: 'text-warning', bg: 'bg-warning/10', label: 'Good' };
    return { color: 'text-muted-foreground', bg: 'bg-muted', label: 'Fair' };
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Users" size={20} color="var(--color-primary)" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">Recent Matches</h2>
          <span className="bg-muted text-muted-foreground px-2 py-1 rounded-full text-sm">
            {matches?.length}
          </span>
        </div>
        
        <Link to="/matches-overview">
          <Button
            variant="outline"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
            iconSize={16}
          >
            View All
          </Button>
        </Link>
      </div>
      {matches?.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Users" size={24} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No matches yet</h3>
          <p className="text-muted-foreground mb-4">
            Start searching for skills to find potential learning partners
          </p>
          <Link to="/skill-search-results">
            <Button
              variant="default"
              iconName="Search"
              iconPosition="left"
            >
              Find Matches
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {matches?.slice(0, 3)?.map((match) => {
            const matchScore = getMatchScore(match?.matchScore);
            
            return (
              <div
                key={match?.id}
                className="border border-border rounded-lg p-4 hover:shadow-soft transition-shadow duration-200"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <Image
                      src={match?.avatar}
                      alt={match?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-foreground truncate">{match?.name}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${matchScore?.color} ${matchScore?.bg}`}>
                        {match?.matchScore}% {matchScore?.label}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Icon name="BookOpen" size={14} color="var(--color-primary)" />
                        <span className="text-sm text-muted-foreground">Can teach:</span>
                        <div className="flex items-center space-x-1">
                          <Icon name={getSkillIcon(match?.canTeach)} size={14} />
                          <span className="text-sm font-medium text-foreground">{match?.canTeach}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Icon name="Target" size={14} color="var(--color-secondary)" />
                        <span className="text-sm text-muted-foreground">Wants to learn:</span>
                        <div className="flex items-center space-x-1">
                          <Icon name={getSkillIcon(match?.wantsToLearn)} size={14} />
                          <span className="text-sm font-medium text-foreground">{match?.wantsToLearn}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Icon name="MapPin" size={12} />
                          <span>{match?.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={12} />
                          <span>{match?.lastActive}</span>
                        </div>
                      </div>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="MessageCircle"
                        iconPosition="left"
                        iconSize={14}
                      >
                        Connect
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          
          {matches?.length > 3 && (
            <div className="text-center pt-4">
              <Link to="/matches-overview">
                <Button
                  variant="ghost"
                  iconName="ArrowRight"
                  iconPosition="right"
                >
                  View {matches?.length - 3} more matches
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RecentMatches;