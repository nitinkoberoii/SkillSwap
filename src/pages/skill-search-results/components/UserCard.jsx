import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const UserCard = ({ user, searchQuery, onConnect }) => {
  const isMutualMatch = user?.mutualMatch;
  const matchingSkills = user?.teachingSkills?.filter(skill => 
    skill?.toLowerCase()?.includes(searchQuery?.toLowerCase() || '')
  );

  const handleConnect = () => {
    onConnect(user?.id, user?.name);
  };

  return (
    <div className={`bg-card border rounded-lg p-6 hover:shadow-elevated transition-all duration-200 ${
      isMutualMatch ? 'border-success bg-success/5' : 'border-border'
    }`}>
      {isMutualMatch && (
        <div className="flex items-center gap-2 mb-4 text-success text-sm font-medium">
          <Icon name="Heart" size={16} />
          <span>Mutual Match</span>
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-shrink-0">
          <Image
            src={user?.avatar}
            alt={`${user?.name}'s profile`}
            className="w-16 h-16 rounded-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
            <div>
              <h3 className="text-lg font-semibold text-foreground truncate">
                {user?.name}
              </h3>
              <p className="text-sm text-muted-foreground">{user?.location}</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1">
                  <Icon name="Star" size={14} className="text-warning fill-current" />
                  <span className="text-sm text-muted-foreground">{user?.rating}</span>
                </div>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">
                  {user?.completedExchanges} exchanges
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                iconName="User"
                asChild
              >
                <Link to={`/profile/${user?.id}`}>View Profile</Link>
              </Button>
              <Button
                variant="default"
                size="sm"
                iconName="MessageCircle"
                onClick={handleConnect}
              >
                Connect
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                <Icon name="BookOpen" size={16} className="text-primary" />
                Can Teach
              </h4>
              <div className="flex flex-wrap gap-2">
                {user?.teachingSkills?.map((skill, index) => (
                  <span
                    key={index}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      matchingSkills?.includes(skill)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                <Icon name="Target" size={16} className="text-secondary" />
                Wants to Learn
              </h4>
              <div className="flex flex-wrap gap-2">
                {user?.learningSkills?.slice(0, 3)?.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary"
                  >
                    {skill}
                  </span>
                ))}
                {user?.learningSkills?.length > 3 && (
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                    +{user?.learningSkills?.length - 3} more
                  </span>
                )}
              </div>
            </div>

            {user?.bio && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {user?.bio}
              </p>
            )}

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Icon name="Clock" size={12} />
                <span>Last active {user?.lastActive}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="MapPin" size={12} />
                <span>{user?.timezone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;