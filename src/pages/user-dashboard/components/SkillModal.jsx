import React, { useState, useEffect } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const SkillModal = ({ isOpen, onClose, onSave, skill, type }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    level: 'Beginner',
    tags: ''
  });

  const [errors, setErrors] = useState({});

  const levelOptions = [
    { value: 'Beginner', label: 'Beginner' },
    { value: 'Intermediate', label: 'Intermediate' },
    { value: 'Advanced', label: 'Advanced' },
    { value: 'Expert', label: 'Expert' }
  ];

  useEffect(() => {
    if (skill) {
      setFormData({
        name: skill?.name || '',
        description: skill?.description || '',
        level: skill?.level || 'Beginner',
        tags: skill?.tags ? skill?.tags?.join(', ') : ''
      });
    } else {
      setFormData({
        name: '',
        description: '',
        level: 'Beginner',
        tags: ''
      });
    }
    setErrors({});
  }, [skill, isOpen]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) {
      newErrors.name = 'Skill name is required';
    }
    
    if (formData?.name?.trim()?.length < 2) {
      newErrors.name = 'Skill name must be at least 2 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const skillData = {
      name: formData?.name?.trim(),
      description: formData?.description?.trim(),
      level: type === 'teaching' ? formData?.level : undefined,
      tags: formData?.tags ? formData?.tags?.split(',')?.map(tag => tag?.trim())?.filter(tag => tag) : []
    };

    onSave(skillData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-lg shadow-elevated w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">
            {skill ? 'Edit' : 'Add'} {type === 'teaching' ? 'Teaching Skill' : 'Learning Interest'}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            iconSize={20}
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label="Skill Name"
            type="text"
            placeholder="e.g., JavaScript, Photography, Cooking"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            error={errors?.name}
            required
          />

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Description
            </label>
            <textarea
              className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
              rows={3}
              placeholder={`Describe your ${type === 'teaching' ? 'expertise and what you can teach' : 'learning goals and what you want to achieve'}`}
              value={formData?.description}
              onChange={(e) => handleInputChange('description', e?.target?.value)}
            />
          </div>

          {type === 'teaching' && (
            <Select
              label="Skill Level"
              options={levelOptions}
              value={formData?.level}
              onChange={(value) => handleInputChange('level', value)}
              placeholder="Select your skill level"
            />
          )}

          <Input
            label="Tags (optional)"
            type="text"
            placeholder="e.g., frontend, beginner-friendly, remote"
            description="Separate multiple tags with commas"
            value={formData?.tags}
            onChange={(e) => handleInputChange('tags', e?.target?.value)}
          />

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
            >
              {skill ? 'Update' : 'Add'} Skill
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SkillModal;