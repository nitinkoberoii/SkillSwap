import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ searchQuery, onSearchChange, onSearch, resultsCount, isLoading }) => {
  const [localQuery, setLocalQuery] = useState(searchQuery || '');

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSearchChange(localQuery);
    onSearch(localQuery);
  };

  const handleClear = () => {
    setLocalQuery('');
    onSearchChange('');
    onSearch('');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search for skills (e.g., JavaScript, Photography, Guitar)"
              value={localQuery}
              onChange={(e) => setLocalQuery(e?.target?.value)}
              className="w-full"
            />
          </div>
          <div className="flex gap-2">
            <Button
              type="submit"
              variant="default"
              iconName="Search"
              iconPosition="left"
              loading={isLoading}
              className="whitespace-nowrap"
            >
              Search
            </Button>
            {localQuery && (
              <Button
                type="button"
                variant="outline"
                iconName="X"
                onClick={handleClear}
                className="whitespace-nowrap"
              >
                Clear
              </Button>
            )}
          </div>
        </div>
        
        {searchQuery && (
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              {isLoading ? 'Searching...' : `${resultsCount} ${resultsCount === 1 ? 'result' : 'results'} for "${searchQuery}"`}
            </span>
            <div className="flex items-center gap-2">
              <Icon name="Filter" size={16} />
              <span>Advanced filters coming soon</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default SearchBar;