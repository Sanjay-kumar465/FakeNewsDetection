import React from 'react';
import Icon from '../../../components/AppIcon';

const CredibilityScoreCard = ({ score, confidence, riskLevel, analysisType }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreBgColor = (score) => {
    if (score >= 80) return 'bg-success/10 border-success/20';
    if (score >= 60) return 'bg-warning/10 border-warning/20';
    return 'bg-error/10 border-error/20';
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'low': return 'Shield';
      case 'medium': return 'AlertTriangle';
      case 'high': return 'AlertCircle';
      default: return 'Shield';
    }
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'low': return 'text-success';
      case 'medium': return 'text-warning';
      case 'high': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className={`rounded-lg border-2 p-6 ${getScoreBgColor(score)}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-foreground">Credibility Score</h2>
        <div className="flex items-center space-x-2">
          <Icon 
            name={getRiskIcon(riskLevel)} 
            size={20} 
            className={getRiskColor(riskLevel)} 
          />
          <span className={`text-sm font-medium capitalize ${getRiskColor(riskLevel)}`}>
            {riskLevel} Risk
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Score */}
        <div className="text-center">
          <div className={`text-5xl font-bold ${getScoreColor(score)} mb-2`}>
            {score}%
          </div>
          <p className="text-sm text-muted-foreground">Credibility Score</p>
        </div>

        {/* Confidence Level */}
        <div className="text-center">
          <div className="text-3xl font-semibold text-foreground mb-2">
            {confidence}%
          </div>
          <p className="text-sm text-muted-foreground">Confidence Level</p>
        </div>

        {/* Analysis Type */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Icon 
              name={analysisType === 'text' ? 'FileText' : 'Link'} 
              size={32} 
              className="text-accent" 
            />
          </div>
          <p className="text-sm text-muted-foreground capitalize">
            {analysisType} Analysis
          </p>
        </div>
      </div>

      {/* Risk Assessment Summary */}
      <div className="mt-6 p-4 bg-background/50 rounded-lg">
        <h3 className="font-medium text-foreground mb-2">Risk Assessment Summary</h3>
        <p className="text-sm text-muted-foreground">
          {score >= 80 
            ? "Content appears to be credible with strong factual backing and reliable sources."
            : score >= 60
            ? "Content shows mixed signals. Some concerns identified that require attention."
            : "Content exhibits multiple red flags indicating potential misinformation or bias."
          }
        </p>
      </div>
    </div>
  );
};

export default CredibilityScoreCard;