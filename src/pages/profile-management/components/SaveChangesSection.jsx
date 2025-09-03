import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SaveChangesSection = ({ 
  isEditing, 
  isSaving, 
  hasChanges, 
  onSave, 
  onCancel,
  saveMessage 
}) => {
  if (!isEditing) return null;

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Save" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Save Changes</h3>
            <p className="text-sm text-muted-foreground">
              {hasChanges ? 'You have unsaved changes' : 'No changes to save'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={onCancel}
            disabled={isSaving}
            iconName="X"
            iconPosition="left"
          >
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={onSave}
            disabled={!hasChanges || isSaving}
            loading={isSaving}
            iconName="Save"
            iconPosition="left"
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
      {/* Save Status Message */}
      {saveMessage && (
        <div className={`mt-4 p-3 rounded-md flex items-center space-x-2 ${
          saveMessage?.type === 'success' ?'bg-success/10 text-success border border-success/20' :'bg-error/10 text-error border border-error/20'
        }`}>
          <Icon 
            name={saveMessage?.type === 'success' ? 'CheckCircle' : 'AlertCircle'} 
            size={16} 
          />
          <span className="text-sm">{saveMessage?.text}</span>
        </div>
      )}
    </div>
  );
};

export default SaveChangesSection;