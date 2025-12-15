import React from 'react';
import Icon from '../../../components/AppIcon';

const InputModeToggle = ({ activeMode, onModeChange, isAnalyzing }) => {
  const modes = [
    {
      id: 'text',
      label: 'Paste Text',
      icon: 'FileText',
      description: 'Analyze text content directly'
    },
    {
      id: 'url',
      label: 'URL Input',
      icon: 'Link',
      description: 'Analyze content from web URL'
    }
  ];

  return (
    <div className="bg-card rounded-lg border shadow-sm p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Input Method</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Zap" size={16} className="text-accent" />
          <span className="text-sm text-muted-foreground">Real-time Analysis</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {modes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            disabled={isAnalyzing}
            className={`relative p-4 rounded-lg border-2 transition-all duration-200 text-left ${
              activeMode === mode.id
                ? 'border-accent bg-accent/5 shadow-sm'
                : 'border-border hover:border-accent/50 hover:bg-muted/50'
            } ${isAnalyzing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-md ${
                activeMode === mode.id 
                  ? 'bg-accent text-accent-foreground' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                <Icon name={mode.icon} size={20} />
              </div>
              <div className="flex-1">
                <h4 className={`font-medium ${
                  activeMode === mode.id ? 'text-accent' : 'text-foreground'
                }`}>
                  {mode.label}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {mode.description}
                </p>
              </div>
              {activeMode === mode.id && (
                <div className="absolute top-2 right-2">
                  <Icon name="Check" size={16} className="text-accent" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Mode-specific hints */}
      <div className="mt-4 p-3 bg-muted rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-muted-foreground mt-0.5" />
          <div className="text-sm text-muted-foreground">
            {activeMode === 'text' ? (
              <span>
                <strong>Text Mode:</strong> Paste news articles, social media posts, or any text content. 
                Minimum 10 characters required for analysis.
              </span>
            ) : (
              <span>
                <strong>URL Mode:</strong> Enter the URL of a news article or webpage. 
                Our system will extract and analyze the content automatically.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputModeToggle;