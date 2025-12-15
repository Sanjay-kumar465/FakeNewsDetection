import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';
import Input from './Input';
import Icon from '../AppIcon';

const QuickAnalysisWidget = () => {
  const [inputText, setInputText] = useState('');
  const [inputUrl, setInputUrl] = useState('');
  const [activeTab, setActiveTab] = useState('text');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    const content = activeTab === 'text' ? inputText : inputUrl;
    
    if (!content.trim()) {
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate analysis processing
    setTimeout(() => {
      setIsAnalyzing(false);
      navigate('/analysis-results', { 
        state: { 
          content, 
          type: activeTab,
          timestamp: new Date().toISOString()
        } 
      });
    }, 2000);
  };

  const handleFullAnalysis = () => {
    navigate('/text-analysis');
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Quick Analysis</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={handleFullAnalysis}
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={14}
        >
          Full Analysis
        </Button>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-4 bg-muted rounded-lg p-1">
        <button
          onClick={() => setActiveTab('text')}
          className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
            activeTab === 'text' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Icon name="FileText" size={16} />
          <span>Text</span>
        </button>
        <button
          onClick={() => setActiveTab('url')}
          className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
            activeTab === 'url' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Icon name="Link" size={16} />
          <span>URL</span>
        </button>
      </div>

      {/* Input Area */}
      <div className="space-y-4">
        {activeTab === 'text' ? (
          <div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste text content to analyze for misinformation..."
              className="w-full h-32 px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
              disabled={isAnalyzing}
            />
            <p className="text-xs text-muted-foreground mt-1">
              {inputText.length}/5000 characters
            </p>
          </div>
        ) : (
          <Input
            type="url"
            placeholder="Enter article URL to analyze..."
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            disabled={isAnalyzing}
          />
        )}

        <div className="flex space-x-3">
          <Button
            onClick={handleAnalyze}
            disabled={
              isAnalyzing || 
              (activeTab === 'text' ? !inputText.trim() : !inputUrl.trim())
            }
            loading={isAnalyzing}
            iconName="Search"
            iconPosition="left"
            className="flex-1"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Now'}
          </Button>
          
          <Button
            variant="outline"
            onClick={() => {
              setInputText('');
              setInputUrl('');
            }}
            disabled={isAnalyzing}
            iconName="RotateCcw"
            size="icon"
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-semibold text-foreground font-mono">1,247</p>
            <p className="text-xs text-muted-foreground">Analyzed Today</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-success font-mono">94.2%</p>
            <p className="text-xs text-muted-foreground">Accuracy Rate</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-warning font-mono">0.8s</p>
            <p className="text-xs text-muted-foreground">Avg Response</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickAnalysisWidget;