import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const AnalysisInputPanel = ({ 
  inputMode, 
  textContent, 
  urlContent, 
  onTextChange, 
  onUrlChange, 
  onAnalyze, 
  isAnalyzing,
  onClear 
}) => {
  const [charCount, setCharCount] = useState(0);
  const maxChars = 5000;

  useEffect(() => {
    setCharCount(textContent.length);
  }, [textContent]);

  const handleTextChange = (e) => {
    const value = e.target.value;
    if (value.length <= maxChars) {
      onTextChange(value);
    }
  };

  const isAnalyzeDisabled = () => {
    if (inputMode === 'text') {
      return !textContent.trim() || textContent.length < 10;
    }
    return !urlContent.trim() || !isValidUrl(urlContent);
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Content Analysis</h2>
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={20} className="text-accent" />
          <span className="text-sm text-muted-foreground">AI-Powered Detection</span>
        </div>
      </div>

      {/* Input Area */}
      <div className="space-y-4">
        {inputMode === 'text' ? (
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Text Content
            </label>
            <div className="relative">
              <textarea
                value={textContent}
                onChange={handleTextChange}
                placeholder="Paste the news article, social media post, or any text content you want to analyze for authenticity. Our AI will examine linguistic patterns, fact-check claims, and assess credibility..."
                className="w-full h-64 px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                disabled={isAnalyzing}
              />
              <div className="absolute bottom-3 right-3 flex items-center space-x-2">
                <span className={`text-xs ${
                  charCount > maxChars * 0.9 
                    ? 'text-warning' 
                    : charCount > maxChars * 0.8 
                    ? 'text-muted-foreground' 
                    : 'text-muted-foreground'
                }`}>
                  {charCount}/{maxChars}
                </span>
                {textContent && (
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={onClear}
                    disabled={isAnalyzing}
                    iconName="X"
                    iconSize={14}
                  />
                )}
              </div>
            </div>
            {textContent.length < 10 && textContent.length > 0 && (
              <p className="text-xs text-warning">
                Minimum 10 characters required for analysis
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <Input
              label="Article URL"
              type="url"
              placeholder="https://example.com/news-article"
              value={urlContent}
              onChange={(e) => onUrlChange(e.target.value)}
              disabled={isAnalyzing}
              description="Enter the URL of a news article or web page to analyze"
              error={urlContent && !isValidUrl(urlContent) ? "Please enter a valid URL" : ""}
            />
          </div>
        )}

        {/* Analysis Options */}
        <div className="bg-muted rounded-lg p-4 space-y-3">
          <h3 className="text-sm font-medium text-foreground">Analysis Options</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="sentiment"
                defaultChecked
                className="rounded border-border"
                disabled={isAnalyzing}
              />
              <label htmlFor="sentiment" className="text-sm text-foreground">
                Sentiment Analysis
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="source"
                defaultChecked
                className="rounded border-border"
                disabled={isAnalyzing}
              />
              <label htmlFor="source" className="text-sm text-foreground">
                Source Credibility
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="linguistic"
                defaultChecked
                className="rounded border-border"
                disabled={isAnalyzing}
              />
              <label htmlFor="linguistic" className="text-sm text-foreground">
                Linguistic Patterns
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="factcheck"
                defaultChecked
                className="rounded border-border"
                disabled={isAnalyzing}
              />
              <label htmlFor="factcheck" className="text-sm text-foreground">
                Fact Verification
              </label>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 pt-4">
          <Button
            onClick={onAnalyze}
            disabled={isAnalyzeDisabled() || isAnalyzing}
            loading={isAnalyzing}
            iconName="Search"
            iconPosition="left"
            className="flex-1"
          >
            {isAnalyzing ? 'Analyzing Content...' : 'Analyze Content'}
          </Button>
          
          <Button
            variant="outline"
            onClick={onClear}
            disabled={isAnalyzing || (!textContent && !urlContent)}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Clear
          </Button>
        </div>

        {/* Quick Tips */}
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mt-6">
          <div className="flex items-start space-x-3">
            <Icon name="Lightbulb" size={18} className="text-accent mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">Analysis Tips</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Longer texts provide more accurate analysis results</li>
                <li>• Include headlines and main content for comprehensive analysis</li>
                <li>• URLs are analyzed by extracting and processing the article content</li>
                <li>• Analysis considers context, sources, and linguistic indicators</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisInputPanel;