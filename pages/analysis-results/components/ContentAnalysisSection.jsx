import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ContentAnalysisSection = ({ analysisData }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const analysisItems = [
    {
      title: "Linguistic Patterns",
      icon: "MessageSquare",
      findings: [
        "Emotional language detected in 23% of content",
        "Sensational headlines with clickbait indicators",
        "Inconsistent writing style suggesting multiple authors",
        "Excessive use of superlatives and absolute statements"
      ],
      score: 72
    },
    {
      title: "Factual Consistency",
      icon: "CheckCircle",
      findings: [
        "3 factual claims verified against reliable sources",
        "2 unverifiable statements requiring further investigation",
        "Timeline inconsistencies in reported events",
        "Missing attribution for statistical claims"
      ],
      score: 68
    },
    {
      title: "Emotional Manipulation",
      icon: "Heart",
      findings: [
        "Fear-based language detected in key passages",
        "Appeals to emotion over logical reasoning",
        "Polarizing statements designed to provoke reaction",
        "Confirmation bias targeting specific viewpoints"
      ],
      score: 45
    },
    {
      title: "Source Attribution",
      icon: "Link",
      findings: [
        "Limited citation of primary sources",
        "Reliance on secondary and tertiary sources",
        "Missing links to supporting documentation",
        "Vague references without specific attribution"
      ],
      score: 58
    }
  ];

  const getScoreColor = (score) => {
    if (score >= 70) return 'text-success';
    if (score >= 50) return 'text-warning';
    return 'text-error';
  };

  const getScoreBg = (score) => {
    if (score >= 70) return 'bg-success/10';
    if (score >= 50) return 'bg-warning/10';
    return 'bg-error/10';
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm">
      <div 
        className="flex items-center justify-between p-6 cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <Icon name="Search" size={24} className="text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Content Analysis</h3>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          className="text-muted-foreground" 
        />
      </div>

      {isExpanded && (
        <div className="px-6 pb-6 space-y-6">
          {analysisItems.map((item, index) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Icon name={item.icon} size={20} className="text-accent" />
                  <h4 className="font-medium text-foreground">{item.title}</h4>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreBg(item.score)}`}>
                  <span className={getScoreColor(item.score)}>{item.score}%</span>
                </div>
              </div>

              <div className="space-y-2">
                {item.findings.map((finding, findingIndex) => (
                  <div key={findingIndex} className="flex items-start space-x-2">
                    <Icon 
                      name="Dot" 
                      size={16} 
                      className="text-muted-foreground mt-0.5 flex-shrink-0" 
                    />
                    <p className="text-sm text-muted-foreground">{finding}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Educational Tooltip */}
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={20} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground mb-1">How Content Analysis Works</h4>
                <p className="text-sm text-muted-foreground">
                  Our AI analyzes linguistic patterns, factual consistency, emotional manipulation tactics, 
                  and source attribution quality. Each metric is scored independently and contributes to 
                  the overall credibility assessment.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentAnalysisSection;