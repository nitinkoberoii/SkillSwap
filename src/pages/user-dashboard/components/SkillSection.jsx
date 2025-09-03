import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import SkillCard from './SkillCard';
import SkillModal from './SkillModal';

const SkillSection = ({ title, skills, type, onAddSkill, onEditSkill, onRemoveSkill }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);

  const handleAddClick = () => {
    setEditingSkill(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (skill) => {
    setEditingSkill(skill);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingSkill(null);
  };

  const handleSkillSave = (skillData) => {
    if (editingSkill) {
      onEditSkill({ ...skillData, id: editingSkill?.id });
    } else {
      onAddSkill(skillData);
    }
    handleModalClose();
  };

  const getIcon = () => {
    return type === 'teaching' ? 'BookOpen' : 'Target';
  };

  const getAddButtonText = () => {
    return type === 'teaching' ? 'Add Teaching Skill' : 'Add Learning Interest';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={getIcon()} size={20} color="var(--color-primary)" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">{title}</h2>
          <span className="bg-muted text-muted-foreground px-2 py-1 rounded-full text-sm">
            {skills?.length}
          </span>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          iconSize={16}
          onClick={handleAddClick}
        >
          {getAddButtonText()}
        </Button>
      </div>
      {skills?.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name={getIcon()} size={24} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">
            {type === 'teaching' ? 'No teaching skills yet' : 'No learning interests yet'}
          </h3>
          <p className="text-muted-foreground mb-4">
            {type === 'teaching' ?'Add skills you can teach to help others learn' :'Add skills you want to learn to find teachers'
            }
          </p>
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            onClick={handleAddClick}
          >
            {getAddButtonText()}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills?.map((skill) => (
            <SkillCard
              key={skill?.id}
              skill={skill}
              type={type}
              onEdit={handleEditClick}
              onRemove={onRemoveSkill}
            />
          ))}
        </div>
      )}
      {isModalOpen && (
        <SkillModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onSave={handleSkillSave}
          skill={editingSkill}
          type={type}
        />
      )}
    </div>
  );
};

export default SkillSection;