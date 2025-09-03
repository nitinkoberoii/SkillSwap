import React from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const PersonalInfoSection = ({ 
  formData, 
  handleInputChange, 
  errors, 
  isEditing, 
  setIsEditing 
}) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="User" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Personal Information</h2>
            <p className="text-sm text-muted-foreground">Update your basic profile details</p>
          </div>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-3 py-2 text-sm text-primary hover:bg-primary/10 rounded-md transition-colors duration-200"
          >
            <Icon name="Edit2" size={16} />
            <span>Edit</span>
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Full Name"
          type="text"
          name="fullName"
          value={formData?.fullName}
          onChange={handleInputChange}
          placeholder="Enter your full name"
          error={errors?.fullName}
          required
          disabled={!isEditing}
        />

        <Input
          label="Email Address"
          type="email"
          name="email"
          value={formData?.email}
          onChange={handleInputChange}
          placeholder="Enter your email"
          error={errors?.email}
          required
          disabled={!isEditing}
        />

        <Input
          label="Phone Number"
          type="tel"
          name="phone"
          value={formData?.phone}
          onChange={handleInputChange}
          placeholder="Enter your phone number"
          error={errors?.phone}
          disabled={!isEditing}
        />

        <Input
          label="Location"
          type="text"
          name="location"
          value={formData?.location}
          onChange={handleInputChange}
          placeholder="City, State/Country"
          error={errors?.location}
          disabled={!isEditing}
        />
      </div>
      <div className="mt-6">
        <Input
          label="Bio"
          type="text"
          name="bio"
          value={formData?.bio}
          onChange={handleInputChange}
          placeholder="Tell others about yourself and your interests..."
          description="A brief description that will be visible to other users"
          error={errors?.bio}
          disabled={!isEditing}
        />
      </div>
      <div className="mt-6">
        <Input
          label="Years of Experience"
          type="number"
          name="experience"
          value={formData?.experience}
          onChange={handleInputChange}
          placeholder="0"
          description="Total years of professional or relevant experience"
          error={errors?.experience}
          min="0"
          max="50"
          disabled={!isEditing}
        />
      </div>
    </div>
  );
};

export default PersonalInfoSection;