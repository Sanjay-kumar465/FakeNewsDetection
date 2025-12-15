import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ActionButtonsSection = ({ analysisData, onAction }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    if (onAction) {
      onAction('bookmark', { bookmarked: !isBookmarked });
    }
  };

  const handleExport = async (format) => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      if (onAction) {
        onAction('export', { format });
      }
    }, 2000);
  };

  const handleShare = (platform) => {
    setShowShareMenu(false);
    if (onAction) {
      onAction('share', { platform });
    }
  };

  const handleReviewRequest = () => {
    setShowReviewModal(true);
    if (onAction) {
      onAction('review_request', {});
    }
  };

  const shareOptions = [
    { platform: 'twitter', label: 'Twitter', icon: 'Twitter' },
    { platform: 'facebook', label: 'Facebook', icon: 'Facebook' },
    { platform: 'linkedin', label: 'LinkedIn', icon: 'Linkedin' },
    { platform: 'email', label: 'Email', icon: 'Mail' },
    { platform: 'copy', label: 'Copy Link', icon: 'Copy' }
  ];

  const exportOptions = [
    { format: 'pdf', label: 'PDF Report', icon: 'FileText' },
    { format: 'json', label: 'JSON Data', icon: 'Code' },
    { format: 'csv', label: 'CSV Summary', icon: 'Table' }
  ];

  return (
    <div className="bg-card rounded-lg border shadow-sm p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Actions</h3>

      <div className="flex flex-wrap gap-3">
        {/* Bookmark */}
        <Button
          variant={isBookmarked ? "default" : "outline"}
          onClick={handleBookmark}
          iconName={isBookmarked ? "BookmarkCheck" : "Bookmark"}
          iconPosition="left"
          className="flex-1 min-w-[160px]"
        >
          {isBookmarked ? 'Bookmarked' : 'Bookmark'}
        </Button>

        {/* Export */}
        <div className="relative flex-1 min-w-[160px]">
          <Button
            variant="outline"
            onClick={() => setShowShareMenu(false)}
            iconName="Download"
            iconPosition="left"
            loading={isExporting}
            className="justify-start w-full"
          >
            {isExporting ? 'Exporting...' : 'Export'}
          </Button>
          {/* Export Dropdown (hidden by default) */}
          <div className="absolute top-full left-0 mt-1 w-full bg-card border border-border rounded-lg shadow-lg z-10 hidden group-hover:block">
            {exportOptions.map((option) => (
              <button
                key={option.format}
                onClick={() => handleExport(option.format)}
                className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg"
              >
                <Icon name={option.icon} size={16} />
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Share */}
        <div className="relative flex-1 min-w-[160px]">
          <Button
            variant="outline"
            onClick={() => setShowShareMenu(!showShareMenu)}
            iconName="Share"
            iconPosition="left"
            className="justify-start w-full"
          >
            Share
          </Button>
          {showShareMenu && (
            <div className="absolute top-full left-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg z-10">
              {shareOptions.map((option) => (
                <button
                  key={option.platform}
                  onClick={() => handleShare(option.platform)}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg"
                >
                  <Icon name={option.icon} size={16} />
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Human Review */}
        <Button
          variant="outline"
          onClick={handleReviewRequest}
          iconName="Users"
          iconPosition="left"
          className="flex-1 min-w-[160px]"
        >
          Request Review
        </Button>
      </div>

      {/* Additional Actions */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex flex-wrap gap-2">
          <Button variant="ghost" size="sm" iconName="Flag" iconPosition="left">
            Report Issue
          </Button>
          <Button variant="ghost" size="sm" iconName="MessageSquare" iconPosition="left">
            Provide Feedback
          </Button>
          <Button variant="ghost" size="sm" iconName="RefreshCw" iconPosition="left">
            Re-analyze
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-sm text-muted-foreground">Analysis Time</p>
            <p className="text-lg font-semibold text-foreground">2.8s</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Sources Checked</p>
            <p className="text-lg font-semibold text-foreground">12</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Confidence</p>
            <p className="text-lg font-semibold text-accent">76%</p>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg border shadow-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-foreground">Request Human Review</h4>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowReviewModal(false)}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Request a human expert to review this analysis for additional verification.
              This is recommended for borderline cases or when higher confidence is needed.
            </p>
            <div className="flex space-x-3">
              <Button
                onClick={() => {
                  setShowReviewModal(false);
                  if (onAction) onAction('review_submitted', {});
                }}
                className="flex-1"
              >
                Submit Request
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowReviewModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActionButtonsSection;
