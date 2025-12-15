import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';


const FilterControls = ({ onFilterChange, currentFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const dateRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 3 months' },
    { value: '1y', label: 'Last year' },
    { value: 'all', label: 'All time' }
  ];

  const contentTypeOptions = [
    { value: 'all', label: 'All Content Types' },
    { value: 'text', label: 'Text Analysis' },
    { value: 'url', label: 'URL Analysis' },
    { value: 'social', label: 'Social Media' },
    { value: 'news', label: 'News Articles' }
  ];

  const regionOptions = [
    { value: 'global', label: 'Global' },
    { value: 'us', label: 'United States' },
    { value: 'eu', label: 'Europe' },
    { value: 'asia', label: 'Asia Pacific' },
    { value: 'other', label: 'Other Regions' }
  ];

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...currentFilters, [key]: value });
  };

  const resetFilters = () => {
    onFilterChange({
      dateRange: '30d',
      contentType: 'all',
      region: 'global'
    });
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={resetFilters}
            iconName="RotateCcw"
            iconPosition="left"
            iconSize={14}
          >
            Reset
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            iconSize={14}
          >
            {isExpanded ? 'Less' : 'More'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Select
          label="Date Range"
          options={dateRangeOptions}
          value={currentFilters.dateRange}
          onChange={(value) => handleFilterChange('dateRange', value)}
        />
        
        <Select
          label="Content Type"
          options={contentTypeOptions}
          value={currentFilters.contentType}
          onChange={(value) => handleFilterChange('contentType', value)}
        />
        
        <Select
          label="Region"
          options={regionOptions}
          value={currentFilters.region}
          onChange={(value) => handleFilterChange('region', value)}
        />
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Quick Presets</label>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onFilterChange({ dateRange: '7d', contentType: 'all', region: 'global' })}
                >
                  This Week
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onFilterChange({ dateRange: '30d', contentType: 'news', region: 'us' })}
                >
                  US News (30d)
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onFilterChange({ dateRange: '90d', contentType: 'social', region: 'global' })}
                >
                  Social Media (3m)
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Export Options</label>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Download"
                  iconPosition="left"
                  iconSize={14}
                >
                  CSV
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="FileText"
                  iconPosition="left"
                  iconSize={14}
                >
                  PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterControls;