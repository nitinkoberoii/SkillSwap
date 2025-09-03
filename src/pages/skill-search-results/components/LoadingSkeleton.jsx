import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="space-y-6">
      {[...Array(6)]?.map((_, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-muted rounded-full animate-pulse" />
            </div>
            
            <div className="flex-1 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div className="space-y-2">
                  <div className="h-5 bg-muted rounded animate-pulse w-32" />
                  <div className="h-4 bg-muted rounded animate-pulse w-24" />
                  <div className="h-3 bg-muted rounded animate-pulse w-28" />
                </div>
                <div className="flex gap-2">
                  <div className="h-8 bg-muted rounded animate-pulse w-20" />
                  <div className="h-8 bg-muted rounded animate-pulse w-20" />
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="h-4 bg-muted rounded animate-pulse w-20 mb-2" />
                  <div className="flex flex-wrap gap-2">
                    {[...Array(3)]?.map((_, i) => (
                      <div key={i} className="h-6 bg-muted rounded-full animate-pulse w-16" />
                    ))}
                  </div>
                </div>
                
                <div>
                  <div className="h-4 bg-muted rounded animate-pulse w-24 mb-2" />
                  <div className="flex flex-wrap gap-2">
                    {[...Array(2)]?.map((_, i) => (
                      <div key={i} className="h-6 bg-muted rounded-full animate-pulse w-20" />
                    ))}
                  </div>
                </div>
                
                <div className="h-4 bg-muted rounded animate-pulse w-full" />
                <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
                
                <div className="flex items-center gap-4">
                  <div className="h-3 bg-muted rounded animate-pulse w-20" />
                  <div className="h-3 bg-muted rounded animate-pulse w-16" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;