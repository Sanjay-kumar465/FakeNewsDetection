import React from 'react';

import Button from '../../../components/ui/Button';

const ViewToggle = ({ currentView, onViewChange }) => {
  return (
    <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
      <Button
        variant={currentView === 'cards' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onViewChange('cards')}
        iconName="LayoutGrid"
        iconSize={16}
        className={`${currentView === 'cards' ? 'shadow-sm' : ''}`}
      >
        Cards
      </Button>
      
      <Button
        variant={currentView === 'table' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onViewChange('table')}
        iconName="List"
        iconSize={16}
        className={`${currentView === 'table' ? 'shadow-sm' : ''}`}
      >
        Table
      </Button>
    </div>
  );
};

export default ViewToggle;