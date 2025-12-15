import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SimilarArticlesSection = ({ similarArticles }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const mockSimilarArticles = [
    {
      id: 1,
      title: "Breaking: Major Economic Policy Changes Announced",
      source: "Financial Times",
      credibilityScore: 89,
      publishedAt: "2025-07-14T06:30:00Z",
      similarity: 94,
      thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=200&fit=crop",
      status: "verified",
      differences: [
        "Includes additional expert commentary",
        "More detailed statistical analysis",
        "Different perspective on implementation timeline"
      ]
    },
    {
      id: 2,
      title: "Economic Reforms: What You Need to Know",
      source: "Reuters",
      credibilityScore: 92,
      publishedAt: "2025-07-14T07:15:00Z",
      similarity: 87,
      thumbnail: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&h=200&fit=crop",
      status: "verified",
      differences: [
        "Focus on international market impact",
        "Quotes from different government officials",
        "Historical context comparison"
      ]
    },
    {
      id: 3,
      title: "URGENT: Economy in Crisis After New Policies",
      source: "NewsDaily24",
      credibilityScore: 34,
      publishedAt: "2025-07-14T08:00:00Z",
      similarity: 76,
      thumbnail: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&h=200&fit=crop",
      status: "suspicious",
      differences: [
        "Sensationalized headline and content",
        "Lacks credible source attribution",
        "Contains unverified claims and speculation"
      ]
    },
    {
      id: 4,
      title: "Policy Update: Gradual Economic Adjustments Planned",
      source: "Associated Press",
      credibilityScore: 91,
      publishedAt: "2025-07-14T05:45:00Z",
      similarity: 82,
      thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=200&fit=crop",
      status: "verified",
      differences: [
        "More conservative tone and analysis",
        "Emphasis on gradual implementation",
        "Broader economic context provided"
      ]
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
      case 'suspicious': return 'AlertTriangle';
      case 'false': return 'XCircle';
      default: return 'Clock';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'text-success';
      case 'suspicious': return 'text-warning';
      case 'false': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const published = new Date(timestamp);
    const diffInHours = Math.floor((now - published) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours === 1) return '1 hour ago';
    return `${diffInHours} hours ago`;
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm">
      <div 
        className="flex items-center justify-between p-6 cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <Icon name="Copy" size={24} className="text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Similar Articles</h3>
          <span className="bg-accent/10 text-accent px-2 py-1 rounded-full text-sm font-medium">
            {mockSimilarArticles.length}
          </span>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          className="text-muted-foreground" 
        />
      </div>

      {isExpanded && (
        <div className="px-6 pb-6 space-y-4">
          {mockSimilarArticles.map((article) => (
            <div key={article.id} className="border rounded-lg p-4 hover:bg-muted/30 transition-colors">
              <div className="flex gap-4">
                {/* Thumbnail */}
                <div className="w-24 h-16 flex-shrink-0 overflow-hidden rounded-md">
                  <Image 
                    src={article.thumbnail} 
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-foreground line-clamp-2 text-sm">
                      {article.title}
                    </h4>
                    <div className="flex items-center space-x-2 ml-4 flex-shrink-0">
                      <Icon 
                        name={getStatusIcon(article.status)} 
                        size={16} 
                        className={getStatusColor(article.status)} 
                      />
                      <div className={`px-2 py-1 rounded text-xs font-medium ${getScoreBg(article.credibilityScore)}`}>
                        <span className={getScoreColor(article.credibilityScore)}>
                          {article.credibilityScore}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                    <span className="font-medium">{article.source}</span>
                    <span>•</span>
                    <span>{formatTimeAgo(article.publishedAt)}</span>
                    <span>•</span>
                    <span className="text-accent font-medium">{article.similarity}% similar</span>
                  </div>

                  {/* Key Differences */}
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-foreground">Key Differences:</p>
                    {article.differences.slice(0, 2).map((diff, index) => (
                      <div key={index} className="flex items-start space-x-1">
                        <Icon 
                          name="Dot" 
                          size={12} 
                          className="text-muted-foreground mt-0.5 flex-shrink-0" 
                        />
                        <p className="text-xs text-muted-foreground">{diff}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Timeline Analysis */}
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mt-6">
            <div className="flex items-start space-x-3">
              <Icon name="Timeline" size={20} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground mb-1">Timeline Analysis</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Story first appeared 3 hours ago and has been covered by 4 different sources.
                </p>
                <div className="text-xs text-muted-foreground">
                  <p>• First report: Associated Press (5:45 AM)</p>
                  <p>• Major coverage: Financial Times, Reuters (6:30-7:15 AM)</p>
                  <p>• Questionable source: NewsDaily24 (8:00 AM)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SimilarArticlesSection;