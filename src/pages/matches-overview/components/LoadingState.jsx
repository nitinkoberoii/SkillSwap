import React from 'react';
import Icon from '../../../components/AppIcon';

const LoadingState = ({ message = "Finding your perfect skill matches..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="max-w-md text-center">
        {/* Animated Icon */}
        <div className="relative w-16 h-16 mx-auto mb-6">
          <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
          <div className="relative w-16 h-16 bg-primary rounded-full flex items-center justify-center">
            <Icon 
              name="Users" 
              size={32} 
              className="text-primary-foreground animate-pulse" 
            />
          </div>
        </div>

        {/* Loading Message */}
        <h3 className="text-lg font-semibold text-foreground mb-3">
          Finding Matches
        </h3>
        <p className="text-muted-foreground mb-8">
          {message}
        </p>

        {/* Progress Indicators */}
        <div className="space-y-4">
          <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>

          {/* Loading Steps */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
              <span className="text-muted-foreground">Analyzing your skills</span>
              <Icon name="Check" size={16} className="text-success" />
            </div>
            <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
              <span className="text-muted-foreground">Finding compatible users</span>
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
            <div className="flex items-center justify-between p-2 bg-muted/30 rounded opacity-50">
              <span className="text-muted-foreground">Calculating match scores</span>
              <div className="w-4 h-4 border-2 border-muted-foreground/30 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingState;