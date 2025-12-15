import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import SearchAndFilter from '../../components/ui/SearchAndFilter';
import HistoryCard from './components/HistoryCard';
import HistoryTable from './components/HistoryTable';
import BulkActions from './components/BulkActions';
import EmptyState from './components/EmptyState';
import ViewToggle from './components/ViewToggle';
import AdvancedFilters from './components/AdvancedFilters';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const AnalysisHistory = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    dateRange: 'all',
    status: 'all',
    source: 'all',
    riskLevel: 'all'
  });
  const [advancedFilters, setAdvancedFilters] = useState({});
  const [selectedItems, setSelectedItems] = useState([]);
  const [currentView, setCurrentView] = useState('cards');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Mock analysis history data
  const [analysisHistory, setAnalysisHistory] = useState([
    {
      id: 1,
      title: "Breaking: Major Economic Policy Changes Announced",
      content: `The government has announced significant changes to economic policy that will affect millions of citizens. The new measures include tax reforms, healthcare adjustments, and infrastructure investments. These changes are expected to take effect next quarter and will have widespread implications for businesses and individuals alike.`,
      type: "text",
      source: "Economic Times",
      credibilityScore: 85,
      timestamp: "2025-01-14T06:30:00.000Z",
      isBookmarked: true,
      riskLevel: "low"
    },
    {
      id: 2,
      title: "Celebrity Scandal Rocks Entertainment Industry",
      content: `A major celebrity has been involved in a controversial incident that has sent shockwaves through the entertainment industry. Sources close to the situation report that this could have significant implications for upcoming projects and endorsement deals.`,
      type: "url",
      source: "Entertainment Weekly",
      credibilityScore: 45,
      timestamp: "2025-01-13T14:15:00.000Z",
      isBookmarked: false,
      riskLevel: "high"
    },
    {
      id: 3,
      title: "Scientific Breakthrough in Renewable Energy",
      content: `Researchers at a leading university have announced a breakthrough in solar panel efficiency that could revolutionize the renewable energy sector. The new technology promises to increase energy output by 40% while reducing manufacturing costs.`,
      type: "text",
      source: "Science Daily",
      credibilityScore: 92,
      timestamp: "2025-01-13T09:45:00.000Z",
      isBookmarked: true,
      riskLevel: "low"
    },
    {
      id: 4,
      title: "Local Weather Alert: Severe Storm Warning",
      content: `Meteorologists have issued a severe weather warning for the metropolitan area. Residents are advised to take necessary precautions as heavy rainfall and strong winds are expected throughout the weekend.`,
      type: "url",
      source: "Weather Channel",
      credibilityScore: 78,
      timestamp: "2025-01-12T16:20:00.000Z",
      isBookmarked: false,
      riskLevel: "low"
    },
    {
      id: 5,
      title: "Miracle Cure Claims Spread on Social Media",
      content: `A viral social media post claims that a common household item can cure various ailments. Medical professionals have expressed concern about the spread of unverified health information and urge people to consult healthcare providers.`,
      type: "text",
      source: "Social Media",
      credibilityScore: 25,
      timestamp: "2025-01-12T11:30:00.000Z",
      isBookmarked: false,
      riskLevel: "critical"
    },
    {
      id: 6,
      title: "Technology Giant Announces New Product Line",
      content: `A major technology company has unveiled its latest product lineup featuring advanced AI capabilities and improved user interfaces. The announcement was made at their annual conference and has generated significant interest from industry analysts.`,
      type: "url",
      source: "Tech Crunch",
      credibilityScore: 88,
      timestamp: "2025-01-11T13:00:00.000Z",
      isBookmarked: true,
      riskLevel: "low"
    },
    {
      id: 7,
      title: "Investment Opportunity Too Good to Be True",
      content: `An email campaign promises extraordinary returns on a new investment opportunity with minimal risk. Financial experts warn that such claims are typically associated with fraudulent schemes and advise extreme caution.`,
      type: "text",
      source: "Email Campaign",
      credibilityScore: 15,
      timestamp: "2025-01-11T08:15:00.000Z",
      isBookmarked: false,
      riskLevel: "critical"
    },
    {
      id: 8,
      title: "Educational Reform Initiative Launched",
      content: `The Department of Education has launched a comprehensive reform initiative aimed at improving educational outcomes across all grade levels. The program includes teacher training, curriculum updates, and technology integration.`,
      type: "url",
      source: "Education Week",
      credibilityScore: 82,
      timestamp: "2025-01-10T15:45:00.000Z",
      isBookmarked: false,
      riskLevel: "low"
    }
  ]);

  // Filter and search logic
  const filteredAnalyses = useMemo(() => {
    let filtered = [...analysisHistory];

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(analysis =>
        analysis.title.toLowerCase().includes(query) ||
        analysis.content.toLowerCase().includes(query) ||
        analysis.source.toLowerCase().includes(query)
      );
    }

    // Apply basic filters
    if (filters.dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (filters.dateRange) {
        case 'today':
          filterDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
        case 'quarter':
          filterDate.setMonth(now.getMonth() - 3);
          break;
        case 'year':
          filterDate.setFullYear(now.getFullYear() - 1);
          break;
      }
      
      filtered = filtered.filter(analysis => 
        new Date(analysis.timestamp) >= filterDate
      );
    }

    if (filters.riskLevel !== 'all') {
      filtered = filtered.filter(analysis => analysis.riskLevel === filters.riskLevel);
    }

    if (filters.source !== 'all') {
      filtered = filtered.filter(analysis => analysis.type === filters.source);
    }

    // Apply advanced filters
    if (advancedFilters.bookmarkedOnly) {
      filtered = filtered.filter(analysis => analysis.isBookmarked);
    }

    if (advancedFilters.highRiskOnly) {
      filtered = filtered.filter(analysis => analysis.credibilityScore < 50);
    }

    if (advancedFilters.scoreRange && advancedFilters.scoreRange !== 'all') {
      const [min, max] = advancedFilters.scoreRange.split('-').map(Number);
      filtered = filtered.filter(analysis => 
        analysis.credibilityScore >= min && analysis.credibilityScore <= max
      );
    }

    return filtered;
  }, [analysisHistory, searchQuery, filters, advancedFilters]);

  // Handle pull-to-refresh
  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  // Handle item selection
  const handleSelectItem = (id, selected) => {
    if (selected) {
      setSelectedItems(prev => [...prev, id]);
    } else {
      setSelectedItems(prev => prev.filter(item => item !== id));
    }
  };

  const handleSelectAll = (selected) => {
    if (selected) {
      setSelectedItems(filteredAnalyses.map(analysis => analysis.id));
    } else {
      setSelectedItems([]);
    }
  };

  // Handle actions
  const handleDelete = (id) => {
    setAnalysisHistory(prev => prev.filter(analysis => analysis.id !== id));
    setSelectedItems(prev => prev.filter(item => item !== id));
  };

  const handleDeleteSelected = () => {
    setAnalysisHistory(prev => 
      prev.filter(analysis => !selectedItems.includes(analysis.id))
    );
    setSelectedItems([]);
  };

  const handleReanalyze = (analysis) => {
    navigate('/text-analysis', {
      state: {
        content: analysis.content,
        type: analysis.type,
        reanalyze: true
      }
    });
  };

  const handleExport = (analysis) => {
    const exportData = {
      title: analysis.title,
      content: analysis.content,
      credibilityScore: analysis.credibilityScore,
      timestamp: analysis.timestamp,
      source: analysis.source
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analysis-${analysis.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportSelected = () => {
    const selectedAnalyses = analysisHistory.filter(analysis => 
      selectedItems.includes(analysis.id)
    );
    
    const exportData = selectedAnalyses.map(analysis => ({
      title: analysis.title,
      content: analysis.content,
      credibilityScore: analysis.credibilityScore,
      timestamp: analysis.timestamp,
      source: analysis.source
    }));
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bulk-analysis-export.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleBookmark = (id) => {
    setAnalysisHistory(prev =>
      prev.map(analysis =>
        analysis.id === id
          ? { ...analysis, isBookmarked: !analysis.isBookmarked }
          : analysis
      )
    );
  };

  const handleBookmarkSelected = () => {
    setAnalysisHistory(prev =>
      prev.map(analysis =>
        selectedItems.includes(analysis.id)
          ? { ...analysis, isBookmarked: true }
          : analysis
      )
    );
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setFilters({
      dateRange: 'all',
      status: 'all',
      source: 'all',
      riskLevel: 'all'
    });
    setAdvancedFilters({});
  };

  const hasActiveFilters = searchQuery || 
    Object.values(filters).some(value => value !== 'all') ||
    Object.keys(advancedFilters).length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6">
        <Breadcrumb />
        
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Analysis History
            </h1>
            <p className="text-muted-foreground">
              Review and manage your previous fake news detection analyses
            </p>
          </div>
          
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            {/* Refresh Button */}
            <Button
              variant="outline"
              onClick={handleRefresh}
              loading={refreshing}
              iconName="RefreshCw"
              iconSize={16}
              className="hidden sm:flex"
            >
              Refresh
            </Button>
            
            {/* View Toggle */}
            <div className="hidden md:block">
              <ViewToggle
                currentView={currentView}
                onViewChange={setCurrentView}
              />
            </div>
            
            {/* Advanced Filters Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              iconName="Settings"
              iconPosition="left"
              iconSize={16}
            >
              Advanced
            </Button>
            
            {/* New Analysis Button */}
            <Button
              onClick={() => navigate('/text-analysis')}
              iconName="Plus"
              iconPosition="left"
              iconSize={16}
            >
              New Analysis
            </Button>
          </div>
        </div>

        {/* Search and Filter */}
        <SearchAndFilter
          onSearch={setSearchQuery}
          onFilter={setFilters}
          initialFilters={filters}
        />

        {/* Advanced Filters */}
        <AdvancedFilters
          filters={advancedFilters}
          onFilterChange={(key, value) => 
            setAdvancedFilters(prev => ({ ...prev, [key]: value }))
          }
          onApplyFilters={() => {}}
          onResetFilters={() => setAdvancedFilters({})}
          isVisible={showAdvancedFilters}
        />

        {/* Bulk Actions */}
        <BulkActions
          selectedCount={selectedItems.length}
          onExportSelected={handleExportSelected}
          onDeleteSelected={handleDeleteSelected}
          onBookmarkSelected={handleBookmarkSelected}
          onClearSelection={() => setSelectedItems([])}
        />

        {/* Results Summary */}
        {filteredAnalyses.length > 0 && (
          <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
            <span>
              Showing {filteredAnalyses.length} of {analysisHistory.length} analyses
            </span>
            
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                iconName="X"
                iconPosition="left"
                iconSize={14}
              >
                Clear all filters
              </Button>
            )}
          </div>
        )}

        {/* Content */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="flex items-center space-x-2">
              <Icon name="Loader2" size={20} className="animate-spin text-accent" />
              <span className="text-muted-foreground">Loading analyses...</span>
            </div>
          </div>
        ) : filteredAnalyses.length === 0 ? (
          <EmptyState
            hasFilters={hasActiveFilters}
            onClearFilters={clearAllFilters}
          />
        ) : (
          <div className="space-y-4">
            {currentView === 'cards' ? (
              <div className="grid gap-4">
                {filteredAnalyses.map((analysis) => (
                  <HistoryCard
                    key={analysis.id}
                    analysis={analysis}
                    onDelete={handleDelete}
                    onReanalyze={handleReanalyze}
                    onExport={handleExport}
                    onBookmark={handleBookmark}
                    isSelected={selectedItems.includes(analysis.id)}
                    onSelect={handleSelectItem}
                  />
                ))}
              </div>
            ) : (
              <HistoryTable
                analyses={filteredAnalyses}
                onDelete={handleDelete}
                onReanalyze={handleReanalyze}
                onExport={handleExport}
                onBookmark={handleBookmark}
                selectedItems={selectedItems}
                onSelectAll={handleSelectAll}
                onSelectItem={handleSelectItem}
              />
            )}
          </div>
        )}

        {/* Load More Button for Infinite Scroll */}
        {filteredAnalyses.length > 0 && filteredAnalyses.length >= 20 && (
          <div className="flex justify-center mt-8">
            <Button
              variant="outline"
              onClick={() => {}}
              iconName="ChevronDown"
              iconPosition="right"
              iconSize={16}
            >
              Load More Analyses
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default AnalysisHistory;