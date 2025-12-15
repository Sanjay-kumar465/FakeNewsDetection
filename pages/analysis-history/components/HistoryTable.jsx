import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HistoryTable = ({ analyses, onDelete, onReanalyze, onExport, onBookmark, selectedItems, onSelectAll, onSelectItem }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'timestamp', direction: 'desc' });
  const navigate = useNavigate();

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-foreground" />
      : <Icon name="ArrowDown" size={14} className="text-foreground" />;
  };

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

  const handleViewResults = (analysis) => {
    navigate('/analysis-results', {
      state: {
        content: analysis.content,
        type: analysis.type,
        timestamp: analysis.timestamp,
        fromHistory: true
      }
    });
  };

  const truncateText = (text, maxLength = 80) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const sortedAnalyses = [...analyses].sort((a, b) => {
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    
    if (sortConfig.direction === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const allSelected = selectedItems.length === analyses.length;
  const someSelected = selectedItems.length > 0 && selectedItems.length < analyses.length;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3 text-left">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = someSelected;
                  }}
                  onChange={(e) => onSelectAll(e.target.checked)}
                  className="w-4 h-4 text-accent bg-background border-border rounded focus:ring-accent focus:ring-2"
                />
              </th>
              
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('timestamp')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-accent"
                >
                  <span>Date</span>
                  {getSortIcon('timestamp')}
                </button>
              </th>
              
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('title')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-accent"
                >
                  <span>Title</span>
                  {getSortIcon('title')}
                </button>
              </th>
              
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('type')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-accent"
                >
                  <span>Type</span>
                  {getSortIcon('type')}
                </button>
              </th>
              
              <th className="px-4 py-3 text-left">
                <span className="text-sm font-medium text-foreground">Source</span>
              </th>
              
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('credibilityScore')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-accent"
                >
                  <span>Credibility</span>
                  {getSortIcon('credibilityScore')}
                </button>
              </th>
              
              <th className="px-4 py-3 text-right">
                <span className="text-sm font-medium text-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-border">
            {sortedAnalyses.map((analysis) => (
              <tr key={analysis.id} className="hover:bg-muted/30 transition-colors duration-150">
                <td className="px-4 py-4">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(analysis.id)}
                    onChange={(e) => onSelectItem(analysis.id, e.target.checked)}
                    className="w-4 h-4 text-accent bg-background border-border rounded focus:ring-accent focus:ring-2"
                  />
                </td>
                
                <td className="px-4 py-4">
                  <div className="text-sm text-foreground">
                    {formatDate(analysis.timestamp)}
                  </div>
                </td>
                
                <td className="px-4 py-4">
                  <div className="max-w-xs">
                    <div className="font-medium text-foreground mb-1">
                      {truncateText(analysis.title, 60)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {truncateText(analysis.content, 100)}
                    </div>
                  </div>
                </td>
                
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={analysis.type === 'url' ? 'Link' : 'FileText'} 
                      size={14} 
                      className="text-muted-foreground" 
                    />
                    <span className="text-sm text-foreground capitalize">
                      {analysis.type}
                    </span>
                  </div>
                </td>
                
                <td className="px-4 py-4">
                  <span className="text-sm text-muted-foreground">
                    {analysis.source || 'Direct Input'}
                  </span>
                </td>
                
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-2">
                    <div className={`px-2 py-1 rounded-full ${getScoreBgColor(analysis.credibilityScore)}`}>
                      <span className={`text-sm font-semibold ${getScoreColor(analysis.credibilityScore)}`}>
                        {analysis.credibilityScore}%
                      </span>
                    </div>
                    <span className={`text-xs ${getScoreColor(analysis.credibilityScore)}`}>
                      {getRiskLevel(analysis.credibilityScore)}
                    </span>
                  </div>
                </td>
                
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleViewResults(analysis)}
                      title="View Results"
                    >
                      <Icon name="Eye" size={16} />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onReanalyze(analysis)}
                      title="Re-analyze"
                    >
                      <Icon name="RefreshCw" size={16} />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onBookmark(analysis.id)}
                      className={analysis.isBookmarked ? 'text-warning' : ''}
                      title={analysis.isBookmarked ? 'Remove Bookmark' : 'Add Bookmark'}
                    >
                      <Icon name={analysis.isBookmarked ? 'Bookmark' : 'BookmarkPlus'} size={16} />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onExport(analysis)}
                      title="Export Report"
                    >
                      <Icon name="Download" size={16} />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(analysis.id)}
                      className="text-error hover:text-error"
                      title="Delete"
                    >
                      <Icon name="Trash2" size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoryTable;