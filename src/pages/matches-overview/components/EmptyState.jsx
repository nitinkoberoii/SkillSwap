import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

const EmptyState = ({ type = 'no-matches', onAction }) => {
  const getEmptyStateContent = () => {
    switch (type) {
      case 'no-matches':
        return {
          icon: 'Users',
          title: 'No Matches Found',
          description: `We couldn't find any skill matches for you right now. This could be because:\n• Your profile needs more skills added\n• No users match your learning interests yet\n• Try expanding your skill categories`,
          actionText: 'Update Profile',
          actionLink: '/profile-management',
          secondaryText: 'Browse Skills',
          secondaryLink: '/skill-search-results'
        };
      case 'loading-error':
        return {
          icon: 'AlertCircle',
          title: 'Unable to Load Matches',
          description: `Something went wrong while loading your matches. Please try again.\n\nIf the problem persists, check your internet connection or contact support.`,
          actionText: 'Try Again',
          actionLink: null,
          secondaryText: 'Go to Dashboard',
          secondaryLink: '/user-dashboard'
        };
      case 'first-time':
        return {
          icon: 'Sparkles',
          title: 'Welcome to SkillSwap Matches!',
          description: `This is where you'll see your skill-sharing connections. To get started:\n• Complete your profile with skills you can teach\n• Add skills you want to learn\n• Our matching system will find perfect learning partners`,
          actionText: 'Complete Profile',
          actionLink: '/profile-management',
          secondaryText: 'Explore Skills',
          secondaryLink: '/skill-search-results'
        };
      default:
        return {
          icon: 'Search',
          title: 'No Results',
          description: 'Try adjusting your filters or search criteria.',
          actionText: 'Clear Filters',
          actionLink: null,
          secondaryText: 'Back to Dashboard',
          secondaryLink: '/user-dashboard'
        };
    }
  };

  const content = getEmptyStateContent();

  const handleAction = () => {
    if (onAction) {
      onAction();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="max-w-md text-center">
        {/* Icon */}
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon 
            name={content?.icon} 
            size={32} 
            className="text-muted-foreground" 
          />
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-foreground mb-3">
          {content?.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground mb-8 leading-relaxed whitespace-pre-line">
          {content?.description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {content?.actionLink ? (
            <Link to={content?.actionLink}>
              <Button variant="default" className="w-full sm:w-auto">
                {content?.actionText}
              </Button>
            </Link>
          ) : (
            <Button 
              variant="default" 
              onClick={handleAction}
              className="w-full sm:w-auto"
            >
              {content?.actionText}
            </Button>
          )}

          {content?.secondaryLink && (
            <Link to={content?.secondaryLink}>
              <Button variant="outline" className="w-full sm:w-auto">
                {content?.secondaryText}
              </Button>
            </Link>
          )}
        </div>

        {/* Additional Help */}
        {type === 'no-matches' && (
          <div className="mt-8 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="Lightbulb" size={20} className="text-warning mt-0.5" />
              <div className="text-left">
                <h4 className="font-medium text-foreground mb-1">Pro Tip</h4>
                <p className="text-sm text-muted-foreground">
                  Add more diverse skills to your profile to increase your chances of finding great matches. 
                  The more skills you can teach or want to learn, the better our matching algorithm works!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmptyState;