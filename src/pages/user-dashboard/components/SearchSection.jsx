import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SearchSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  const popularSkills = [
    'JavaScript', 'Python', 'React', 'Design', 'Photography', 
    'Writing', 'Marketing', 'Cooking', 'Music', 'Language Learning'
  ];

  const handleSearch = async (query = searchQuery) => {
    if (!query?.trim()) return;
    
    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setIsSearching(false);
      navigate(`/skill-search-results?q=${encodeURIComponent(query?.trim())}`);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleSearch();
    }
  };

  const handlePopularSkillClick = (skill) => {
    setSearchQuery(skill);
    handleSearch(skill);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Search" size={20} color="var(--color-primary)" />
        </div>
        <h2 className="text-xl font-semibold text-foreground">Find Skills to Learn</h2>
      </div>
      <div className="space-y-4">
        <div className="flex space-x-3">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search for skills you want to learn..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              onKeyPress={handleKeyPress}
              className="w-full"
            />
          </div>
          <Button
            variant="default"
            iconName="Search"
            iconPosition="left"
            iconSize={16}
            loading={isSearching}
            onClick={() => handleSearch()}
            disabled={!searchQuery?.trim()}
          >
            Search
          </Button>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-3">Popular skills:</p>
          <div className="flex flex-wrap gap-2">
            {popularSkills?.map((skill) => (
              <button
                key={skill}
                onClick={() => handlePopularSkillClick(skill)}
                className="inline-flex items-center px-3 py-1 bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground rounded-full text-sm transition-colors duration-200"
                disabled={isSearching}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icon name="Lightbulb" size={14} color="var(--color-primary)" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground mb-1">Pro Tip</h4>
              <p className="text-sm text-muted-foreground">
                Be specific in your search to find the best matches. For example, search for "React hooks" instead of just "React".
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchSection;