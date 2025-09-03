import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SkillCard = ({ skill, onEdit, onRemove, type }) => {
  const getSkillIcon = (skillName) => {
    const iconMap = {
      'JavaScript': 'Code',
      'Python': 'Terminal',
      'React': 'Zap',
      'Design': 'Palette',
      'Photography': 'Camera',
      'Writing': 'PenTool',
      'Marketing': 'TrendingUp',
      'Cooking': 'ChefHat',
      'Music': 'Music',
      'Language': 'MessageCircle',
      'Fitness': 'Dumbbell',
      'Art': 'Brush'
    };
    return iconMap?.[skillName] || 'Star';
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'text-warning bg-warning/10';
      case 'Intermediate':
        return 'text-primary bg-primary/10';
      case 'Advanced':
        return 'text-success bg-success/10';
      case 'Expert':
        return 'text-secondary bg-secondary/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-soft transition-shadow duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={getSkillIcon(skill?.name)} size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">{skill?.name}</h3>
            {type === 'teaching' && (
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(skill?.level)}`}>
                {skill?.level}
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            iconName="Edit"
            iconSize={16}
            onClick={() => onEdit(skill)}
            className="text-muted-foreground hover:text-foreground"
          >
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Trash2"
            iconSize={16}
            onClick={() => onRemove(skill?.id)}
            className="text-muted-foreground hover:text-error"
          >
          </Button>
        </div>
      </div>
      {skill?.description && (
        <p className="text-sm text-muted-foreground mb-3">{skill?.description}</p>
      )}
      {skill?.tags && skill?.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {skill?.tags?.map((tag, index) => (
            <span
              key={index}
              className="inline-block px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillCard;