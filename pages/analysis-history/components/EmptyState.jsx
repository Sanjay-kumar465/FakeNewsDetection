import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ hasFilters, onClearFilters }) => {
  const navigate = useNavigate();

  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <Icon name="Search" size={24} className="text-muted-foreground" />
        </div>
        
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No results found
        </h3>
        
        <p className="text-muted-foreground text-center mb-6 max-w-md">
          We couldn't find any analyses matching your current filters. Try adjusting your search criteria or clearing the filters.
        </p>
        
        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={onClearFilters}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Clear Filters
          </Button>
          
          <Button
            onClick={() => navigate('/text-analysis')}
            iconName="Plus"
            iconPosition="left"
          >
            New Analysis
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
        <Icon name="History" size={32} className="text-muted-foreground" />
      </div>
      
      <h3 className="text-xl font-semibold text-foreground mb-2">
        No analysis history yet
      </h3>
      
      <p className="text-muted-foreground text-center mb-8 max-w-md">
        Start analyzing news articles and content to build your analysis history. Your previous analyses will appear here for easy reference.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          onClick={() => navigate('/text-analysis')}
          iconName="FileText"
          iconPosition="left"
          size="lg"
        >
          Analyze Text
        </Button>
        
        <Button
          variant="outline"
          onClick={() => navigate('/dashboard')}
          iconName="LayoutDashboard"
          iconPosition="left"
          size="lg"
        >
          Go to Dashboard
        </Button>
      </div>
      
      <div className="mt-8 p-4 bg-muted/50 rounded-lg max-w-md">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={20} className="text-accent mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-1">Pro Tip</h4>
            <p className="text-sm text-muted-foreground">
              Use the quick analysis widget on your dashboard for faster content verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;