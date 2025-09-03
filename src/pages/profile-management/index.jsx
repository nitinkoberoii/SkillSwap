import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import PersonalInfoSection from './components/PersonalInfoSection';
import SkillManagementSection from './components/SkillManagementSection';
import ProfileHeader from './components/ProfileHeader';
import SaveChangesSection from './components/SaveChangesSection';

const ProfileManagement = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);

  // Mock user data - in real app this would come from API/context
  const [originalData] = useState({
    id: 1,
    fullName: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    bio: "Passionate software developer with 8 years of experience in full-stack development. Love teaching and learning new technologies.",
    experience: 8,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    teachingSkills: ["JavaScript", "React", "Node.js", "Python", "UI/UX Design"],
    learningSkills: ["Machine Learning", "DevOps", "Mobile Development", "Data Science"]
  });

  const [formData, setFormData] = useState(originalData);
  const [errors, setErrors] = useState({});

  // Check for changes
  useEffect(() => {
    const hasFormChanges = JSON.stringify(formData) !== JSON.stringify(originalData);
    setHasChanges(hasFormChanges);
  }, [formData, originalData]);

  // Clear save message after 5 seconds
  useEffect(() => {
    if (saveMessage) {
      const timer = setTimeout(() => {
        setSaveMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [saveMessage]);

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData?.phone && !/^\+?[\d\s\-\(\)]+$/?.test(formData?.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (formData?.experience && (formData?.experience < 0 || formData?.experience > 50)) {
      newErrors.experience = 'Experience must be between 0 and 50 years';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      setSaveMessage({
        type: 'error',
        text: 'Please fix the errors above before saving'
      });
      return;
    }

    setIsSaving(true);
    setSaveMessage(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In real app, make API call here
      console.log('Saving profile data:', formData);
      
      setSaveMessage({
        type: 'success',
        text: 'Profile updated successfully!'
      });
      setIsEditing(false);
      setHasChanges(false);
      
    } catch (error) {
      setSaveMessage({
        type: 'error',
        text: 'Failed to save changes. Please try again.'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(originalData);
    setIsEditing(false);
    setErrors({});
    setSaveMessage(null);
    setHasChanges(false);
  };

  const handleAddTeachingSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      teachingSkills: [...prev?.teachingSkills, skill]
    }));
  };

  const handleRemoveTeachingSkill = (index) => {
    setFormData(prev => ({
      ...prev,
      teachingSkills: prev?.teachingSkills?.filter((_, i) => i !== index)
    }));
  };

  const handleUpdateTeachingSkill = (index, newSkill) => {
    setFormData(prev => ({
      ...prev,
      teachingSkills: prev?.teachingSkills?.map((skill, i) => 
        i === index ? newSkill : skill
      )
    }));
  };

  const handleAddLearningSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      learningSkills: [...prev?.learningSkills, skill]
    }));
  };

  const handleRemoveLearningSkill = (index) => {
    setFormData(prev => ({
      ...prev,
      learningSkills: prev?.learningSkills?.filter((_, i) => i !== index)
    }));
  };

  const handleUpdateLearningSkill = (index, newSkill) => {
    setFormData(prev => ({
      ...prev,
      learningSkills: prev?.learningSkills?.map((skill, i) => 
        i === index ? newSkill : skill
      )
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Profile Header */}
          <ProfileHeader
            userData={formData}
            isEditing={isEditing}
            onToggleEdit={() => setIsEditing(true)}
            onCancel={handleCancel}
          />

          <div className="space-y-8">
            {/* Personal Information */}
            <PersonalInfoSection
              formData={formData}
              handleInputChange={handleInputChange}
              errors={errors}
              isEditing={isEditing}
              setIsEditing={setIsEditing}
            />

            {/* Teaching Skills */}
            <SkillManagementSection
              title="Skills I Can Teach"
              icon="BookOpen"
              skills={formData?.teachingSkills}
              onAddSkill={handleAddTeachingSkill}
              onRemoveSkill={handleRemoveTeachingSkill}
              onUpdateSkill={handleUpdateTeachingSkill}
              placeholder="Enter a skill you can teach..."
              description="Share your expertise with others"
              isEditing={isEditing}
            />

            {/* Learning Skills */}
            <SkillManagementSection
              title="Skills I Want to Learn"
              icon="Target"
              skills={formData?.learningSkills}
              onAddSkill={handleAddLearningSkill}
              onRemoveSkill={handleRemoveLearningSkill}
              onUpdateSkill={handleUpdateLearningSkill}
              placeholder="Enter a skill you want to learn..."
              description="Skills you're interested in acquiring"
              isEditing={isEditing}
            />

            {/* Save Changes Section */}
            <SaveChangesSection
              isEditing={isEditing}
              isSaving={isSaving}
              hasChanges={hasChanges}
              onSave={handleSave}
              onCancel={handleCancel}
              saveMessage={saveMessage}
            />
          </div>

          {/* Quick Actions */}
          {!isEditing && (
            <div className="mt-8 text-center">
              <div className="inline-flex items-center space-x-4 text-sm text-muted-foreground">
                <button
                  onClick={() => navigate('/user-dashboard')}
                  className="hover:text-primary transition-colors duration-200"
                >
                  ← Back to Dashboard
                </button>
                <span>•</span>
                <button
                  onClick={() => navigate('/skill-search-results')}
                  className="hover:text-primary transition-colors duration-200"
                >
                  Find Learning Partners →
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProfileManagement;