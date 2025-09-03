import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ searchQuery, onNewSearch }) => {
  const suggestions = [
    "JavaScript", "Python", "Photography", "Guitar", "Cooking", 
    "Spanish", "Marketing", "Yoga", "Drawing", "Public Speaking"
  ];

  const handleSuggestionClick = (suggestion) => {
    onNewSearch(suggestion);
  };

  return (
    <div className="text-center py-12">
      <div className="max-w-md mx-auto">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        
        <h3 className="text-xl font-semibold text-foreground mb-2">
          {searchQuery ? `No results for "${searchQuery}"` : 'Start Your Skill Search'}
        </h3>
        
        <p className="text-muted-foreground mb-6">
          {searchQuery 
            ? "Try adjusting your search terms or explore these popular skills below." :"Search for skills you want to learn and connect with amazing teachers in our community."
          }
        </p>

        {searchQuery && (
          <div className="mb-6">
            <h4 className="text-sm font-medium text-foreground mb-3">Try these popular skills:</h4>
            <div className="flex flex-wrap gap-2 justify-center">
              {suggestions?.slice(0, 6)?.map((skill, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(skill)}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm hover:bg-primary/20 transition-colors duration-200"
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="default"
            iconName="Search"
            iconPosition="left"
            asChild
          >
            <Link to="/user-dashboard">Back to Dashboard</Link>
          </Button>
          <Button
            variant="outline"
            iconName="Users"
            iconPosition="left"
            asChild
          >
            <Link to="/matches-overview">Browse All Matches</Link>
          </Button>
        </div>

        <div className="mt-8 p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-2">
            <Icon name="Lightbulb" size={16} />
            <span className="font-medium">Pro Tip</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Use specific skill names for better results. Instead of "programming", try "JavaScript" or "Python".
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;