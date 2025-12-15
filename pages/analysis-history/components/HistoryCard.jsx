import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HistoryCard = ({ analysis, onDelete, onReanalyze, onExport, onBookmark, isSelected, onSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreBgColor = (score) => {
    if (score >= 80) return 'bg-success/10';
    if (score >= 60) return 'bg-warning/10';
    return 'bg-error/10';
  };

  const getRiskLevel = (score) => {
    if (score >= 80) return 'Low Risk';
    if (score >= 60) return 'Medium Risk';
    return 'High Risk';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleViewResults = () => {
    navigate('/analysis-results', {
      state: {
        content: analysis.content,
        type: analysis.type,
        timestamp: analysis.timestamp,
        fromHistory: true
      }
    });
  };

  const truncateText = (text, maxLength = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3 flex-1">
          {/* Selection Checkbox */}
          <div className="flex items-center pt-1">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={(e) => onSelect(analysis.id, e.target.checked)}
              className="w-4 h-4 text-accent bg-background border-border rounded focus:ring-accent focus:ring-2"
            />
          </div>

          {/* Content Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <Icon 
                name={analysis.type === 'url' ? 'Link' : 'FileText'} 
                size={16} 
                className="text-muted-foreground flex-shrink-0" 
              />
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                {analysis.type} Analysis
              </span>
            </div>
            
            <h3 className="font-medium text-foreground mb-1 line-clamp-2">
              {analysis.title}
            </h3>
            
            <p className="text-sm text-muted-foreground mb-2">
              {isExpanded ? analysis.content : truncateText(analysis.content)}
              {analysis.content.length > 150 && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="ml-1 text-accent hover:underline"
                >
                  {isExpanded ? 'Show less' : 'Show more'}
                </button>
              )}
            </p>

            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span>{formatDate(analysis.timestamp)}</span>
              {analysis.source && (
                <>
                  <span>•</span>
                  <span>{analysis.source}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Credibility Score */}
        <div className="flex flex-col items-end space-y-2 ml-4">
          <div className={`px-3 py-1 rounded-full ${getScoreBgColor(analysis.credibilityScore)}`}>
            <span className={`text-sm font-semibold ${getScoreColor(analysis.credibilityScore)}`}>
              {analysis.credibilityScore}%
            </span>
          </div>
          <span className={`text-xs font-medium ${getScoreColor(analysis.credibilityScore)}`}>
            {getRiskLevel(analysis.credibilityScore)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleViewResults}
            iconName="Eye"
            iconPosition="left"
            iconSize={14}
          >
            View Results
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onReanalyze(analysis)}
            iconName="RefreshCw"
            iconPosition="left"
            iconSize={14}
          >
            Re-analyze
          </Button>
        </div>

        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onBookmark(analysis.id)}
            className={analysis.isBookmarked ? 'text-warning' : ''}
          >
            <Icon name={analysis.isBookmarked ? 'Bookmark' : 'BookmarkPlus'} size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onExport(analysis)}
          >
            <Icon name="Download" size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigator.share && navigator.share({
              title: analysis.title,
              text: `Analysis result: ${analysis.credibilityScore}% credibility`,
              url: window.location.href
            })}
          >
            <Icon name="Share" size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(analysis.id)}
            className="text-error hover:text-error"
          >
            <Icon name="Trash2" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HistoryCard;