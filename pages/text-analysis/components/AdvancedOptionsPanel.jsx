import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AdvancedOptionsPanel = ({ isVisible, onToggle, isAnalyzing }) => {
  const [batchMode, setBatchMode] = useState(false);
  const [selectedModel, setSelectedModel] = useState('standard');
  const [analysisDepth, setAnalysisDepth] = useState('comprehensive');
  const [languageDetection, setLanguageDetection] = useState(true);
  const [crossReference, setCrossReference] = useState(true);
  const [historicalComparison, setHistoricalComparison] = useState(false);

  const modelOptions = [
    { value: 'standard', label: 'Standard Model', description: 'Balanced accuracy and speed' },
    { value: 'advanced', label: 'Advanced Model', description: 'Higher accuracy, slower processing' },
    { value: 'rapid', label: 'Rapid Model', description: 'Faster processing, good accuracy' }
  ];

  const depthOptions = [
    { value: 'basic', label: 'Basic Analysis', description: 'Core authenticity check' },
    { value: 'comprehensive', label: 'Comprehensive', description: 'Full analysis suite' },
    { value: 'deep', label: 'Deep Analysis', description: 'Maximum detail and accuracy' }
  ];

  const resetToDefaults = () => {
    setBatchMode(false);
    setSelectedModel('standard');
    setAnalysisDepth('comprehensive');
    setLanguageDetection(true);
    setCrossReference(true);
    setHistoricalComparison(false);
  };

  if (!isVisible) {
    return (
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={onToggle}
          iconName="Settings"
          iconPosition="left"
          disabled={isAnalyzing}
        >
          Advanced Options
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border shadow-sm p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Icon name="Settings" size={20} className="text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Advanced Options</h3>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={resetToDefaults}
            disabled={isAnalyzing}
            iconName="RotateCcw"
            iconSize={14}
          >
            Reset
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            disabled={isAnalyzing}
          >
            <Icon name="ChevronUp" size={16} />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Analysis Configuration */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground mb-3">Analysis Configuration</h4>
          
          <Select
            label="Analysis Model"
            options={modelOptions}
            value={selectedModel}
            onChange={setSelectedModel}
            disabled={isAnalyzing}
            description="Choose the AI model for content analysis"
          />

          <Select
            label="Analysis Depth"
            options={depthOptions}
            value={analysisDepth}
            onChange={setAnalysisDepth}
            disabled={isAnalyzing}
            description="Select the thoroughness of analysis"
          />
        </div>

        {/* Feature Toggles */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground mb-3">Analysis Features</h4>
          
          <div className="space-y-3">
            <Checkbox
              label="Automatic Language Detection"
              description="Detect and adapt analysis for different languages"
              checked={languageDetection}
              onChange={(e) => setLanguageDetection(e.target.checked)}
              disabled={isAnalyzing}
            />

            <Checkbox
              label="Cross-Reference Verification"
              description="Check claims against multiple fact-checking databases"
              checked={crossReference}
              onChange={(e) => setCrossReference(e.target.checked)}
              disabled={isAnalyzing}
            />

            <Checkbox
              label="Historical Comparison"
              description="Compare with previously analyzed similar content"
              checked={historicalComparison}
              onChange={(e) => setHistoricalComparison(e.target.checked)}
              disabled={isAnalyzing}
            />

            <Checkbox
              label="Batch Processing Mode"
              description="Enable processing of multiple articles simultaneously"
              checked={batchMode}
              onChange={(e) => setBatchMode(e.target.checked)}
              disabled={isAnalyzing}
            />
          </div>
        </div>
      </div>

      {/* Batch Processing Options */}
      {batchMode && (
        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="font-medium text-foreground mb-4">Batch Processing</h4>
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Upload" size={20} className="text-accent mt-1" />
              <div className="flex-1">
                <h5 className="font-medium text-foreground mb-2">Upload Multiple Files</h5>
                <p className="text-sm text-muted-foreground mb-3">
                  Upload CSV, TXT, or JSON files containing multiple articles for batch analysis.
                  Maximum 100 articles per batch.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Upload"
                  iconPosition="left"
                  disabled={isAnalyzing}
                >
                  Choose Files
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Performance Impact Warning */}
      <div className="mt-6 p-4 bg-warning/5 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={18} className="text-warning mt-0.5" />
          <div>
            <h5 className="font-medium text-foreground mb-1">Performance Impact</h5>
            <p className="text-sm text-muted-foreground">
              Advanced features and deeper analysis may increase processing time. 
              {selectedModel === 'advanced' && ' Advanced model adds 2-3x processing time.'}
              {analysisDepth === 'deep' && ' Deep analysis may take 30-60 seconds longer.'}
              {batchMode && ' Batch processing is queued and may take several minutes.'}
            </p>
          </div>
        </div>
      </div>

      {/* Algorithm Information */}
      <div className="mt-6 pt-6 border-t border-border">
        <details className="group">
          <summary className="cursor-pointer flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm font-medium">
              <Icon name="Info" size={16} className="text-muted-foreground" />
              <span>Algorithm Information</span>
            </div>
            <Icon name="ChevronDown" size={16} className="text-muted-foreground group-open:rotate-180 transition-transform" />
          </summary>
          <div className="mt-3 text-sm text-muted-foreground">
            <p>Our analysis uses a combination of natural language processing, machine learning, and linguistic pattern matching techniques to evaluate content authenticity.</p>
          </div>
        </details>
      </div>
    </div>
  );
};

export default AdvancedOptionsPanel;