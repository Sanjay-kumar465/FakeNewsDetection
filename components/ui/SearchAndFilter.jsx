import React, { useState, useEffect } from 'react';
import Input from './Input';
import Select from './Select';
import Button from './Button';
import Icon from '../AppIcon';

const SearchAndFilter = ({ onSearch, onFilter, initialFilters = {} }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    dateRange: 'all',
    status: 'all',
    source: 'all',
    riskLevel: 'all',
    ...initialFilters
  });
  const [isExpanded, setIsExpanded] = useState(false);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onSearch) {
        onSearch(searchQuery);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, onSearch]);

  // Filter options
  const filterOptions = {
    dateRange: [
      { value: 'all', label: 'All Time' },
      { value: 'today', label: 'Today' },
      { value: 'week', label: 'This Week' },
      { value: 'month', label: 'This Month' },
      { value: 'quarter', label: 'This Quarter' },
      { value: 'year', label: 'This Year' }
    ],
    status: [
      { value: 'all', label: 'All Status' },
      { value: 'verified', label: 'Verified' },
      { value: 'suspicious', label: 'Suspicious' },
      { value: 'false', label: 'False Information' },
      { value: 'pending', label: 'Pending Review' }
    ],
    source: [
      { value: 'all', label: 'All Sources' },
      { value: 'text', label: 'Text Analysis' },
      { value: 'url', label: 'URL Analysis' },
      { value: 'social', label: 'Social Media' },
      { value: 'news', label: 'News Articles' }
    ],
    riskLevel: [
      { value: 'all', label: 'All Risk Levels' },
      { value: 'low', label: 'Low Risk' },
      { value: 'medium', label: 'Medium Risk' },
      { value: 'high', label: 'High Risk' },
      { value: 'critical', label: 'Critical Risk' }
    ]
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    if (onFilter) {
      onFilter(newFilters);
    }
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      dateRange: 'all',
      status: 'all',
      source: 'all',
      riskLevel: 'all'
    };
    setFilters(clearedFilters);
    setSearchQuery('');
    if (onFilter) {
      onFilter(clearedFilters);
    }
    if (onSearch) {
      onSearch('');
    }
  };

  const getActiveFilterCount = () => {
    return Object.values(filters).filter(value => value !== 'all').length;
  };

  const activeFilterCount = getActiveFilterCount();

  return (
    <div className="sticky top-16 z-40 bg-background border-b border-border p-4 space-y-4">
      {/* Search Bar */}
      <div className="flex items-center space-x-3">
        <div className="flex-1 relative">
          <Input
            type="search"
            placeholder="Search analysis history..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
          <Icon 
            name="Search" 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
        </div>
        
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
          className="relative"
        >
          Filters
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>

        {(searchQuery || activeFilterCount > 0) && (
          <Button
            variant="ghost"
            size="icon"
            onClick={clearAllFilters}
            title="Clear all filters"
          >
            <Icon name="X" size={18} />
          </Button>
        )}
      </div>

      {/* Expanded Filters */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border animate-slide-in">
          <Select
            label="Date Range"
            options={filterOptions.dateRange}
            value={filters.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
          />
          
          <Select
            label="Status"
            options={filterOptions.status}
            value={filters.status}
            onChange={(value) => handleFilterChange('status', value)}
          />
          
          <Select
            label="Source Type"
            options={filterOptions.source}
            value={filters.source}
            onChange={(value) => handleFilterChange('source', value)}
          />
          
          <Select
            label="Risk Level"
            options={filterOptions.riskLevel}
            value={filters.riskLevel}
            onChange={(value) => handleFilterChange('riskLevel', value)}
          />
        </div>
      )}

      {/* Active Filter Chips */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(filters).map(([key, value]) => {
            if (value === 'all') return null;
            
            const option = filterOptions[key]?.find(opt => opt.value === value);
            if (!option) return null;

            return (
              <div
                key={`${key}-${value}`}
                className="flex items-center space-x-1 bg-accent/10 text-accent px-2 py-1 rounded-md text-sm"
              >
                <span>{option.label}</span>
                <button
                  onClick={() => handleFilterChange(key, 'all')}
                  className="hover:bg-accent/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;