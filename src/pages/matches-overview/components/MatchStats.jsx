import React from 'react';
import Icon from '../../../components/AppIcon';

const MatchStats = ({ stats }) => {
  const {
    totalMatches,
    mutualMatches,
    teachingOpportunities,
    learningOpportunities,
    averageMatchScore,
    newMatchesToday
  } = stats;

  const statItems = [
    {
      label: 'Total Matches',
      value: totalMatches,
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Mutual Matches',
      value: mutualMatches,
      icon: 'ArrowLeftRight',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Teaching Opportunities',
      value: teachingOpportunities,
      icon: 'GraduationCap',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      label: 'Learning Opportunities',
      value: learningOpportunities,
      icon: 'BookOpen',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      label: 'Average Match Score',
      value: `${averageMatchScore}%`,
      icon: 'Target',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      label: 'New Today',
      value: newMatchesToday,
      icon: 'Sparkles',
      color: 'text-error',
      bgColor: 'bg-error/10'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="BarChart3" size={20} className="text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Match Statistics</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statItems?.map((item, index) => (
          <div key={index} className="text-center">
            <div className={`w-12 h-12 ${item?.bgColor} rounded-lg flex items-center justify-center mx-auto mb-2`}>
              <Icon name={item?.icon} size={20} className={item?.color} />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {item?.value}
            </div>
            <div className="text-xs text-muted-foreground leading-tight">
              {item?.label}
            </div>
          </div>
        ))}
      </div>
      {/* Quick Insights */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-muted-foreground">
              {newMatchesToday > 0 ? `${newMatchesToday} new matches today` : 'No new matches today'}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Award" size={16} className="text-warning" />
            <span className="text-muted-foreground">
              {averageMatchScore >= 80 ? 'Excellent match quality' : 
               averageMatchScore >= 60 ? 'Good match quality' : 'Consider updating your profile'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchStats;