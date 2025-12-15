import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RealTimeResults = ({ 
  content, 
  inputMode, 
  isAnalyzing, 
  analysisResults,
  onSaveAnalysis,
  onExportReport 
}) => {
  const [expandedCard, setExpandedCard] = useState(null);

  // Mock real-time analysis simulation
  const [realtimeScore, setRealtimeScore] = useState(null);

  useEffect(() => {
    if (content && content.length > 10) {
      const timer = setTimeout(() => {
        // Simulate real-time scoring based on content
        const score = Math.max(0.1, Math.min(0.95, 
          0.5 + (content.length / 1000) * 0.2 + Math.random() * 0.3
        ));
        setRealtimeScore(score);
      }, 500);

      return () => clearTimeout(timer);
    } else {
      setRealtimeScore(null);
    }
  }, [content]);

  const getScoreColor = (score) => {
    if (score >= 0.8) return 'text-success';
    if (score >= 0.6) return 'text-warning';
    return 'text-error';
  };

  const getScoreLabel = (score) => {
    if (score >= 0.8) return 'Likely Authentic';
    if (score >= 0.6) return 'Needs Verification';
    return 'Potentially False';
  };

  const getScoreBg = (score) => {
    if (score >= 0.8) return 'bg-success/10 border-success/20';
    if (score >= 0.6) return 'bg-warning/10 border-warning/20';
    return 'bg-error/10 border-error/20';
  };

  const mockAnalysisCards = [
    {
      id: 'credibility',
      title: 'Credibility Score',
      icon: 'Shield',
      content: `Overall authenticity assessment based on multiple factors including source reliability, linguistic patterns, and fact-checking cross-references.`,
      metrics: [
        { label: 'Source Reliability', value: '85%', status: 'good' },
        { label: 'Content Consistency', value: '72%', status: 'medium' },
        { label: 'Fact Verification', value: '91%', status: 'good' }
      ]
    },
    {
      id: 'sentiment',
      title: 'Sentiment Analysis',
      icon: 'Heart',
      content: `Emotional tone and bias detection to identify potential manipulation or inflammatory language patterns.`,
      metrics: [
        { label: 'Emotional Tone', value: 'Neutral', status: 'good' },
        { label: 'Bias Detection', value: 'Low', status: 'good' },
        { label: 'Inflammatory Language', value: '12%', status: 'good' }
      ]
    },
    {
      id: 'linguistic',
      title: 'Linguistic Patterns',
      icon: 'MessageSquare',
      content: `Analysis of writing style, grammar patterns, and linguistic indicators commonly associated with misinformation.`,
      metrics: [
        { label: 'Writing Quality', value: 'Professional', status: 'good' },
        { label: 'Grammar Score', value: '94%', status: 'good' },
        { label: 'Complexity Index', value: 'Moderate', status: 'medium' }
      ]
    },
    {
      id: 'factcheck',
      title: 'Fact Verification',
      icon: 'CheckCircle',
      content: `Cross-reference with known fact-checking databases and verification of claims made in the content.`,
      metrics: [
        { label: 'Verified Claims', value: '8/10', status: 'good' },
        { label: 'Contradictions Found', value: '1', status: 'medium' },
        { label: 'Source Citations', value: '6', status: 'good' }
      ]
    }
  ];

  const toggleCard = (cardId) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  const getMetricColor = (status) => {
    switch (status) {
      case 'good': return 'text-success';
      case 'medium': return 'text-warning';
      case 'poor': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  if (!content || content.length < 10) {
    return (
      <div className="bg-card rounded-lg border shadow-sm p-6 h-full">
        <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
          <div className="p-4 bg-muted rounded-full">
            <Icon name="Search" size={32} className="text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Ready for Analysis
            </h3>
            <p className="text-muted-foreground max-w-md">
              {inputMode === 'text' ?'Enter at least 10 characters of text content to begin real-time analysis' :'Enter a valid URL to start analyzing the content'
              }
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border shadow-sm p-6 h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Analysis Results</h2>
        <div className="flex items-center space-x-2">
          {isAnalyzing && (
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-accent border-t-transparent"></div>
              <span className="text-sm text-muted-foreground">Processing...</span>
            </div>
          )}
        </div>
      </div>

      {/* Real-time Score Display */}
      {realtimeScore && (
        <div className={`rounded-lg border p-4 mb-6 ${getScoreBg(realtimeScore)}`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground mb-1">
                Authenticity Score
              </h3>
              <p className={`text-2xl font-bold ${getScoreColor(realtimeScore)}`}>
                {Math.round(realtimeScore * 100)}%
              </p>
              <p className={`text-sm ${getScoreColor(realtimeScore)}`}>
                {getScoreLabel(realtimeScore)}
              </p>
            </div>
            <div className="text-right">
              <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center ${
                realtimeScore >= 0.8 
                  ? 'border-success text-success' 
                  : realtimeScore >= 0.6 
                  ? 'border-warning text-warning' :'border-error text-error'
              }`}>
                <Icon 
                  name={realtimeScore >= 0.8 ? 'CheckCircle' : realtimeScore >= 0.6 ? 'AlertTriangle' : 'XCircle'} 
                  size={24} 
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analysis Cards */}
      <div className="space-y-4">
        {mockAnalysisCards.map((card) => (
          <div key={card.id} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleCard(card.id)}
              className="w-full p-4 text-left hover:bg-muted/50 transition-colors duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Icon name={card.icon} size={20} className="text-accent" />
                  <h4 className="font-medium text-foreground">{card.title}</h4>
                </div>
                <Icon 
                  name={expandedCard === card.id ? "ChevronUp" : "ChevronDown"} 
                  size={16} 
                  className="text-muted-foreground" 
                />
              </div>
            </button>
            
            {expandedCard === card.id && (
              <div className="px-4 pb-4 border-t border-border bg-muted/20">
                <p className="text-sm text-muted-foreground mb-4 mt-3">
                  {card.content}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {card.metrics.map((metric, index) => (
                    <div key={index} className="bg-background rounded-md p-3">
                      <p className="text-xs text-muted-foreground mb-1">
                        {metric.label}
                      </p>
                      <p className={`font-semibold ${getMetricColor(metric.status)}`}>
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      {realtimeScore && (
        <div className="flex space-x-3 mt-6 pt-4 border-t border-border">
          <Button
            onClick={onSaveAnalysis}
            iconName="Save"
            iconPosition="left"
            className="flex-1"
          >
            Save Analysis
          </Button>
          <Button
            variant="outline"
            onClick={onExportReport}
            iconName="Download"
            iconPosition="left"
            className="flex-1"
          >
            Export Report
          </Button>
        </div>
      )}
    </div>
  );
};

export default RealTimeResults;