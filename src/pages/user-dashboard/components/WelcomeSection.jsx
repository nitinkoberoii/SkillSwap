import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeSection = ({ user, stats }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-muted-foreground">
            Ready to share your skills and learn something new today?
          </p>
        </div>
        <div className="hidden md:block">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="GraduationCap" size={32} color="var(--color-primary)" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-muted/50 rounded-lg p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Icon name="BookOpen" size={20} color="var(--color-primary)" />
          </div>
          <div className="text-2xl font-semibold text-foreground">{stats?.teachingSkills}</div>
          <div className="text-sm text-muted-foreground">Teaching Skills</div>
        </div>
        
        <div className="bg-muted/50 rounded-lg p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Icon name="Target" size={20} color="var(--color-secondary)" />
          </div>
          <div className="text-2xl font-semibold text-foreground">{stats?.learningInterests}</div>
          <div className="text-sm text-muted-foreground">Learning Interests</div>
        </div>
        
        <div className="bg-muted/50 rounded-lg p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Icon name="Users" size={20} color="var(--color-success)" />
          </div>
          <div className="text-2xl font-semibold text-foreground">{stats?.recentMatches}</div>
          <div className="text-sm text-muted-foreground">Recent Matches</div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;