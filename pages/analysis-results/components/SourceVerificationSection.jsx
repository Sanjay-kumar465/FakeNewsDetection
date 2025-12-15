import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SourceVerificationSection = ({ sourceData }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const verificationMetrics = [
    {
      title: "Publisher Credibility",
      icon: "Building",
      score: 78,
      details: [
        "Established news organization with 15+ years history",
        "Editorial standards and fact-checking processes in place",
        "Transparent ownership and funding information",
        "Member of recognized journalism associations"
      ],
      status: "verified"
    },
    {
      title: "Domain Authority",
      icon: "Globe",
      score: 85,
      details: [
        "High domain authority score (DA: 85/100)",
        "Strong backlink profile from reputable sources",
        "Consistent traffic patterns and user engagement",
        "SSL certificate and security measures implemented"
      ],
      status: "verified"
    },
    {
      title: "Cross-Reference Validation",
      icon: "GitBranch",
      score: 62,
      details: [
        "Story covered by 3 other major news outlets",
        "Conflicting details found in 2 alternative reports",
        "Primary source quotes match across publications",
        "Timeline discrepancies require further investigation"
      ],
      status: "partial"
    },
    {
      title: "Author Verification",
      icon: "User",
      score: 71,
      details: [
        "Verified journalist with byline history",
        "Specializes in relevant topic area",
        "Active social media presence with verification",
        "Previous work shows consistent quality standards"
      ],
      status: "verified"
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified': return 'CheckCircle';
      case 'partial': return 'AlertTriangle';
      case 'failed': return 'XCircle';
      default: return 'Clock';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'text-success';
      case 'partial': return 'text-warning';
      case 'failed': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm">
      <div 
        className="flex items-center justify-between p-6 cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <Icon name="Shield" size={24} className="text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Source Verification</h3>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          className="text-muted-foreground" 
        />
      </div>

      {isExpanded && (
        <div className="px-6 pb-6 space-y-6">
          {/* Overall Source Rating */}
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-foreground">Overall Source Rating</h4>
              <div className="flex items-center space-x-2">
                <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-success transition-all duration-300"
                    style={{ width: '74%' }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-success">74%</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Source demonstrates good credibility with established reputation and verification processes.
            </p>
          </div>

          {/* Verification Metrics */}
          <div className="space-y-4">
            {verificationMetrics.map((metric, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Icon name={metric.icon} size={20} className="text-accent" />
                    <h4 className="font-medium text-foreground">{metric.title}</h4>
                    <Icon 
                      name={getStatusIcon(metric.status)} 
                      size={16} 
                      className={getStatusColor(metric.status)} 
                    />
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreBg(metric.score)}`}>
                    <span className={getScoreColor(metric.score)}>{metric.score}%</span>
                  </div>
                </div>

                <div className="space-y-2">
                  {metric.details.map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-start space-x-2">
                      <Icon 
                        name="Dot" 
                        size={16} 
                        className="text-muted-foreground mt-0.5 flex-shrink-0" 
                      />
                      <p className="text-sm text-muted-foreground">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Verification Timeline */}
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Clock" size={20} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground mb-1">Verification Timeline</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Analysis completed on July 14, 2025 at 8:48 AM
                </p>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>• Domain verification: 0.3s</p>
                  <p>• Publisher credibility check: 1.2s</p>
                  <p>• Cross-reference validation: 2.1s</p>
                  <p>• Author verification: 0.8s</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SourceVerificationSection;