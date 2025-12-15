import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActions = ({ selectedCount, onExportSelected, onDeleteSelected, onBookmarkSelected, onClearSelection }) => {
  if (selectedCount === 0) return null;

  return (
    <div className="sticky top-32 z-30 bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6 animate-slide-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={20} className="text-accent" />
            <span className="font-medium text-foreground">
              {selectedCount} item{selectedCount > 1 ? 's' : ''} selected
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onExportSelected}
            iconName="Download"
            iconPosition="left"
            iconSize={14}
          >
            Export ({selectedCount})
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={onBookmarkSelected}
            iconName="BookmarkPlus"
            iconPosition="left"
            iconSize={14}
          >
            Bookmark
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={onDeleteSelected}
            iconName="Trash2"
            iconPosition="left"
            iconSize={14}
            className="text-error border-error hover:bg-error hover:text-white"
          >
            Delete
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            iconName="X"
            iconPosition="left"
            iconSize={14}
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;