import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';


const AdvancedFilters = ({ filters, onFilterChange, onApplyFilters, onResetFilters, isVisible }) => {
  if (!isVisible) return null;

  const scoreRanges = [
    { value: 'all', label: 'All Scores' },
    { value: '0-30', label: '0-30% (High Risk)' },
    { value: '31-60', label: '31-60% (Medium Risk)' },
    { value: '61-80', label: '61-80% (Low Risk)' },
    { value: '81-100', label: '81-100% (Very Low Risk)' }
  ];

  const contentTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'text', label: 'Text Analysis' },
    { value: 'url', label: 'URL Analysis' },
    { value: 'social', label: 'Social Media' },
    { value: 'news', label: 'News Articles' }
  ];

  const sortOptions = [
    { value: 'timestamp-desc', label: 'Newest First' },
    { value: 'timestamp-asc', label: 'Oldest First' },
    { value: 'score-desc', label: 'Highest Score First' },
    { value: 'score-asc', label: 'Lowest Score First' },
    { value: 'title-asc', label: 'Title A-Z' },
    { value: 'title-desc', label: 'Title Z-A' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6 animate-slide-in">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Advanced Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onResetFilters}
          iconName="RotateCcw"
          iconPosition="left"
          iconSize={14}
        >
          Reset All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Date Range */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Date Range</label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="date"
              placeholder="From"
              value={filters.dateFrom || ''}
              onChange={(e) => onFilterChange('dateFrom', e.target.value)}
            />
            <Input
              type="date"
              placeholder="To"
              value={filters.dateTo || ''}
              onChange={(e) => onFilterChange('dateTo', e.target.value)}
            />
          </div>
        </div>

        {/* Score Range */}
        <Select
          label="Credibility Score"
          options={scoreRanges}
          value={filters.scoreRange || 'all'}
          onChange={(value) => onFilterChange('scoreRange', value)}
        />

        {/* Content Type */}
        <Select
          label="Content Type"
          options={contentTypes}
          value={filters.contentType || 'all'}
          onChange={(value) => onFilterChange('contentType', value)}
        />

        {/* Sort Order */}
        <Select
          label="Sort By"
          options={sortOptions}
          value={filters.sortBy || 'timestamp-desc'}
          onChange={(value) => onFilterChange('sortBy', value)}
        />

        {/* Source Filter */}
        <Input
          label="Source Contains"
          type="text"
          placeholder="Filter by source..."
          value={filters.sourceFilter || ''}
          onChange={(e) => onFilterChange('sourceFilter', e.target.value)}
        />

        {/* Title Filter */}
        <Input
          label="Title Contains"
          type="text"
          placeholder="Filter by title..."
          value={filters.titleFilter || ''}
          onChange={(e) => onFilterChange('titleFilter', e.target.value)}
        />
      </div>

      {/* Checkbox Filters */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Additional Filters</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <Checkbox
            label="Bookmarked only"
            checked={filters.bookmarkedOnly || false}
            onChange={(e) => onFilterChange('bookmarkedOnly', e.target.checked)}
          />
          
          <Checkbox
            label="High risk content"
            checked={filters.highRiskOnly || false}
            onChange={(e) => onFilterChange('highRiskOnly', e.target.checked)}
          />
          
          <Checkbox
            label="Recently analyzed"
            checked={filters.recentOnly || false}
            onChange={(e) => onFilterChange('recentOnly', e.target.checked)}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 pt-4 border-t border-border">
        <Button
          variant="outline"
          onClick={onResetFilters}
          iconName="X"
          iconPosition="left"
          iconSize={14}
        >
          Clear
        </Button>
        
        <Button
          onClick={onApplyFilters}
          iconName="Filter"
          iconPosition="left"
          iconSize={14}
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );
};

export default AdvancedFilters;