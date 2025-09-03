import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProfileHeader = ({ userData, isEditing, onToggleEdit, onCancel }) => {
  return (
    <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-lg border border-border p-6 mb-8">
      <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
        {/* Profile Avatar */}
        <div className="relative">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center border-4 border-card shadow-soft">
            {userData?.avatar ? (
              <Image
                src={userData?.avatar}
                alt={`${userData?.fullName}'s profile`}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <Icon name="User" size={32} color="var(--color-muted-foreground)" />
            )}
          </div>
          {isEditing && (
            <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-soft hover:bg-primary/90 transition-colors duration-200">
              <Icon name="Camera" size={16} />
            </button>
          )}
        </div>

        {/* Profile Info */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-1">
                {userData?.fullName || 'Your Name'}
              </h1>
              <p className="text-muted-foreground mb-2">
                {userData?.email || 'your.email@example.com'}
              </p>
              {userData?.location && (
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="MapPin" size={16} />
                  <span>{userData?.location}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3 mt-4 sm:mt-0">
              {isEditing ? (
                <Button
                  variant="outline"
                  onClick={onCancel}
                  iconName="X"
                  iconPosition="left"
                >
                  Cancel
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={onToggleEdit}
                  iconName="Edit2"
                  iconPosition="left"
                >
                  Edit Profile
                </Button>
              )}
            </div>
          </div>

          {/* Profile Stats */}
          <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-border/50">
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">
                {userData?.teachingSkills?.length || 0}
              </div>
              <div className="text-xs text-muted-foreground">Teaching</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">
                {userData?.learningSkills?.length || 0}
              </div>
              <div className="text-xs text-muted-foreground">Learning</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">
                {userData?.experience || 0}
              </div>
              <div className="text-xs text-muted-foreground">Years Exp.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;