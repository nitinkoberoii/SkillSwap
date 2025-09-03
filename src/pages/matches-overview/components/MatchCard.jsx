import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MatchCard = ({ match, onConnect, onViewProfile }) => {
  const { user1, user2, matchScore, sharedSkills, connectionType } = match;

  const getMatchScoreColor = (score) => {
    if (score >= 90) return 'text-success bg-success/10';
    if (score >= 70) return 'text-warning bg-warning/10';
    return 'text-muted-foreground bg-muted';
  };

  const getConnectionTypeIcon = (type) => {
    switch (type) {
      case 'mutual': return 'ArrowLeftRight';
      case 'teaching': return 'GraduationCap';
      case 'learning': return 'BookOpen';
      default: return 'Users';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevated transition-all duration-200">
      {/* Match Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon 
            name={getConnectionTypeIcon(connectionType)} 
            size={20} 
            className="text-primary" 
          />
          <span className="text-sm font-medium text-muted-foreground capitalize">
            {connectionType} Match
          </span>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getMatchScoreColor(matchScore)}`}>
          {matchScore}% Match
        </div>
      </div>
      {/* Users Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* User 1 */}
        <div className="flex items-start space-x-3">
          <div className="relative">
            <Image
              src={user1?.avatar}
              alt={user1?.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-card"></div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">{user1?.name}</h3>
            <p className="text-sm text-muted-foreground mb-2">{user1?.location}</p>
            <div className="flex items-center space-x-1 mb-2">
              <Icon name="Star" size={14} className="text-warning fill-current" />
              <span className="text-sm text-muted-foreground">{user1?.rating}</span>
              <span className="text-xs text-muted-foreground">({user1?.reviews} reviews)</span>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-muted-foreground">Can teach:</div>
              <div className="flex flex-wrap gap-1">
                {user1?.teachingSkills?.slice(0, 2)?.map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                  >
                    {skill}
                  </span>
                ))}
                {user1?.teachingSkills?.length > 2 && (
                  <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                    +{user1?.teachingSkills?.length - 2}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Connection Indicator */}
        <div className="hidden md:flex items-center justify-center">
          <div className="flex items-center space-x-2 text-primary">
            <div className="w-8 h-px bg-primary"></div>
            <Icon name="ArrowLeftRight" size={20} />
            <div className="w-8 h-px bg-primary"></div>
          </div>
        </div>

        {/* User 2 */}
        <div className="flex items-start space-x-3">
          <div className="relative">
            <Image
              src={user2?.avatar}
              alt={user2?.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-card"></div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">{user2?.name}</h3>
            <p className="text-sm text-muted-foreground mb-2">{user2?.location}</p>
            <div className="flex items-center space-x-1 mb-2">
              <Icon name="Star" size={14} className="text-warning fill-current" />
              <span className="text-sm text-muted-foreground">{user2?.rating}</span>
              <span className="text-xs text-muted-foreground">({user2?.reviews} reviews)</span>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-muted-foreground">Wants to learn:</div>
              <div className="flex flex-wrap gap-1">
                {user2?.learningSkills?.slice(0, 2)?.map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-md"
                  >
                    {skill}
                  </span>
                ))}
                {user2?.learningSkills?.length > 2 && (
                  <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                    +{user2?.learningSkills?.length - 2}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Shared Skills */}
      <div className="mb-6">
        <div className="text-sm font-medium text-foreground mb-2">Matching Skills</div>
        <div className="flex flex-wrap gap-2">
          {sharedSkills?.map((skill, index) => (
            <div
              key={index}
              className="flex items-center space-x-1 px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
            >
              <Icon name="Zap" size={14} />
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="default"
          onClick={() => onConnect(match)}
          className="flex-1"
          iconName="MessageCircle"
          iconPosition="left"
        >
          Connect with Both
        </Button>
        <Button
          variant="outline"
          onClick={() => onViewProfile(user1?.id, user2?.id)}
          iconName="Eye"
          iconPosition="left"
        >
          View Profiles
        </Button>
      </div>
    </div>
  );
};

export default MatchCard;