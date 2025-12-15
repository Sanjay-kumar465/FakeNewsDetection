import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import Button from './Button';
import Icon from '../AppIcon';

const ThemeToggle = ({ className, showLabel = false }) => {
  const { theme, toggleTheme, isLoading } = useTheme();

  if (isLoading) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className={className}
        disabled
      >
        <Icon name="Loader2" size={20} className="animate-spin" />
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size={showLabel ? "default" : "icon"}
      onClick={toggleTheme}
      className={className}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <Icon name="Moon" size={20} />
      ) : (
        <Icon name="Sun" size={20} />
      )}
      {showLabel && (
        <span className="ml-2">
          {theme === 'light' ? 'Dark' : 'Light'} Mode
        </span>
      )}
    </Button>
  );
};

export default ThemeToggle;