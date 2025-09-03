import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const SkillManagementSection = ({ 
  title, 
  icon, 
  skills, 
  onAddSkill, 
  onRemoveSkill, 
  onUpdateSkill,
  placeholder,
  description,
  isEditing 
}) => {
  const [newSkill, setNewSkill] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);
  const [editValue, setEditValue] = useState('');

  const handleAddSkill = () => {
    if (newSkill?.trim() && !skills?.includes(newSkill?.trim())) {
      onAddSkill(newSkill?.trim());
      setNewSkill('');
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleAddSkill();
    }
  };

  const startEditing = (index, skill) => {
    setEditingIndex(index);
    setEditValue(skill);
  };

  const saveEdit = () => {
    if (editValue?.trim() && !skills?.includes(editValue?.trim())) {
      onUpdateSkill(editingIndex, editValue?.trim());
    }
    setEditingIndex(-1);
    setEditValue('');
  };

  const cancelEdit = () => {
    setEditingIndex(-1);
    setEditValue('');
  };

  const handleEditKeyPress = (e) => {
    if (e?.key === 'Enter') {
      saveEdit();
    } else if (e?.key === 'Escape') {
      cancelEdit();
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
          <Icon name={icon} size={20} color="var(--color-secondary)" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {/* Add New Skill */}
      {isEditing && (
        <div className="mb-6">
          <div className="flex space-x-2">
            <div className="flex-1">
              <Input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e?.target?.value)}
                onKeyPress={handleKeyPress}
                placeholder={placeholder}
              />
            </div>
            <Button
              variant="outline"
              onClick={handleAddSkill}
              disabled={!newSkill?.trim()}
              iconName="Plus"
              iconPosition="left"
            >
              Add
            </Button>
          </div>
        </div>
      )}
      {/* Skills List */}
      <div className="space-y-3">
        {skills?.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Icon name="BookOpen" size={48} className="mx-auto mb-3 opacity-50" />
            <p>No skills added yet</p>
            {isEditing && (
              <p className="text-sm mt-1">Add your first skill above</p>
            )}
          </div>
        ) : (
          skills?.map((skill, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border/50"
            >
              {editingIndex === index ? (
                <div className="flex items-center space-x-2 flex-1">
                  <Input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e?.target?.value)}
                    onKeyPress={handleEditKeyPress}
                    className="flex-1"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={saveEdit}
                    iconName="Check"
                    className="text-success hover:bg-success/10"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={cancelEdit}
                    iconName="X"
                    className="text-muted-foreground hover:bg-muted"
                  />
                </div>
              ) : (
                <>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-foreground font-medium">{skill}</span>
                  </div>
                  {isEditing && (
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => startEditing(index, skill)}
                        iconName="Edit2"
                        className="text-muted-foreground hover:text-foreground hover:bg-muted"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onRemoveSkill(index)}
                        iconName="Trash2"
                        className="text-error hover:bg-error/10"
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          ))
        )}
      </div>
      {/* Skills Count */}
      {skills?.length > 0 && (
        <div className="mt-4 text-sm text-muted-foreground text-center">
          {skills?.length} skill{skills?.length !== 1 ? 's' : ''} added
        </div>
      )}
    </div>
  );
};

export default SkillManagementSection;