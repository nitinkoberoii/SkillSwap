import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const FilterBar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  matchCount, 
  isLoading 
}) => {
  const skillCategories = [
    { value: 'all', label: 'All Categories' },
    { value: 'technology', label: 'Technology' },
    { value: 'design', label: 'Design' },
    { value: 'business', label: 'Business' },
    { value: 'languages', label: 'Languages' },
    { value: 'creative', label: 'Creative Arts' },
    { value: 'fitness', label: 'Health & Fitness' },
    { value: 'music', label: 'Music' },
    { value: 'cooking', label: 'Cooking' }
  ];

  const sortOptions = [
    { value: 'match_score', label: 'Best Match' },
    { value: 'recent', label: 'Most Recent' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'activity', label: 'Most Active' }
  ];

  const matchStrengthOptions = [
    { value: 'all', label: 'All Matches' },
    { value: 'excellent', label: 'Excellent (90%+)' },
    { value: 'good', label: 'Good (70-89%)' },
    { value: 'fair', label: 'Fair (50-69%)' }
  ];

  const hasActiveFilters = filters?.category !== 'all' || 
                          filters?.matchStrength !== 'all' || 
                          filters?.sortBy !== 'match_score';

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <div className="flex items-center space-x-2 mb-2 sm:mb-0">
          <Icon name="Filter" size={20} className="text-muted-foreground" />
          <h2 className="text-lg font-semibold text-foreground">Filter Matches</h2>
          {!isLoading && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-md">
              {matchCount} matches
            </span>
          )}
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
            className="text-muted-foreground hover:text-foreground"
          >
            Clear Filters
          </Button>
        )}
      </div>
      {/* Filter Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Category Filter */}
        <Select
          label="Skill Category"
          options={skillCategories}
          value={filters?.category}
          onChange={(value) => onFilterChange('category', value)}
          className="w-full"
        />

        {/* Sort By */}
        <Select
          label="Sort By"
          options={sortOptions}
          value={filters?.sortBy}
          onChange={(value) => onFilterChange('sortBy', value)}
          className="w-full"
        />

        {/* Match Strength */}
        <Select
          label="Match Strength"
          options={matchStrengthOptions}
          value={filters?.matchStrength}
          onChange={(value) => onFilterChange('matchStrength', value)}
          className="w-full"
        />

        {/* Quick Actions */}
        <div className="flex items-end">
          <Button
            variant="outline"
            size="default"
            onClick={() => onFilterChange('refresh', true)}
            iconName="RefreshCw"
            iconPosition="left"
            disabled={isLoading}
            className="w-full"
          >
            Refresh
          </Button>
        </div>
      </div>
      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-muted-foreground">Active filters:</span>
            <div className="flex flex-wrap gap-2">
              {filters?.category !== 'all' && (
                <span className="px-2 py-1 bg-primary/10 text-primary rounded-md">
                  {skillCategories?.find(cat => cat?.value === filters?.category)?.label}
                </span>
              )}
              {filters?.matchStrength !== 'all' && (
                <span className="px-2 py-1 bg-secondary/10 text-secondary rounded-md">
                  {matchStrengthOptions?.find(strength => strength?.value === filters?.matchStrength)?.label}
                </span>
              )}
              {filters?.sortBy !== 'match_score' && (
                <span className="px-2 py-1 bg-accent/10 text-accent rounded-md">
                  {sortOptions?.find(sort => sort?.value === filters?.sortBy)?.label}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;