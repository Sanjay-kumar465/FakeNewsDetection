import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MetricCard from './components/MetricCard';
import TrendChart from './components/TrendChart';
import SourceDistributionChart from './components/SourceDistributionChart';
import CategoryBreakdownChart from './components/CategoryBreakdownChart';
import FilterControls from './components/FilterControls';
import AlertNotifications from './components/AlertNotifications';
import RealtimeUpdates from './components/RealtimeUpdates';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const AnalyticsDashboard = () => {
  const [filters, setFilters] = useState({
    dateRange: '30d',
    contentType: 'all',
    region: 'global'
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [filters]);

  // Mock data for metrics
  const metricsData = [
    {
      title: 'Total Analyses',
      value: '24,847',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'Search',
      description: 'Analyses performed this month',
      trend: true
    },
    {
      title: 'Accuracy Rate',
      value: '94.7%',
      change: '+2.3%',
      changeType: 'positive',
      icon: 'Target',
      description: 'Current detection accuracy',
      trend: true
    },
    {
      title: 'Flagged Content',
      value: '3,421',
      change: '+8.7%',
      changeType: 'negative',
      icon: 'AlertTriangle',
      description: 'Suspicious content detected',
      trend: true
    },
    {
      title: 'Active Users',
      value: '8,932',
      change: '+15.2%',
      changeType: 'positive',
      icon: 'Users',
      description: 'Monthly active users',
      trend: true
    }
  ];

  // Mock data for trend chart
  const trendData = [
    { date: 'Jul 8', analyses: 1200, accuracy: 93.2, flagged: 145 },
    { date: 'Jul 9', analyses: 1350, accuracy: 94.1, flagged: 132 },
    { date: 'Jul 10', analyses: 1180, accuracy: 93.8, flagged: 156 },
    { date: 'Jul 11', analyses: 1420, accuracy: 94.5, flagged: 128 },
    { date: 'Jul 12', analyses: 1380, accuracy: 94.2, flagged: 142 },
    { date: 'Jul 13', analyses: 1520, accuracy: 94.8, flagged: 118 },
    { date: 'Jul 14', analyses: 1450, accuracy: 94.7, flagged: 135 }
  ];

  // Mock data for source distribution
  const sourceData = [
    { name: 'News Articles', value: 8420, percentage: 42.1 },
    { name: 'Social Media', value: 6230, percentage: 31.2 },
    { name: 'Text Analysis', value: 3180, percentage: 15.9 },
    { name: 'URL Analysis', value: 1520, percentage: 7.6 },
    { name: 'Other Sources', value: 650, percentage: 3.2 }
  ];

  // Mock data for category breakdown
  const categoryData = [
    { category: 'Politics', verified: 420, suspicious: 85, false: 32 },
    { category: 'Health', verified: 380, suspicious: 92, false: 45 },
    { category: 'Technology', verified: 320, suspicious: 45, false: 18 },
    { category: 'Sports', verified: 280, suspicious: 35, false: 12 },
    { category: 'Entertainment', verified: 250, suspicious: 48, false: 22 },
    { category: 'Business', verified: 220, suspicious: 38, false: 15 }
  ];

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setIsLoading(true);
  };

  const handleExportReport = () => {
    // Simulate report generation
    console.log('Generating analytics report...');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-6">
          <Breadcrumb />
          <div className="flex items-center justify-center h-64">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
              <span className="text-lg text-muted-foreground">Loading analytics...</span>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6">
        <Breadcrumb />
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Comprehensive insights into fake news detection trends and platform statistics
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <Button
              variant="outline"
              onClick={handleExportReport}
              iconName="Download"
              iconPosition="left"
              iconSize={16}
            >
              Export Report
            </Button>
            <Button
              variant="outline"
              iconName="RefreshCw"
              iconPosition="left"
              iconSize={16}
            >
              Refresh
            </Button>
          </div>
        </div>

        {/* Alert Notifications */}
        <AlertNotifications />

        {/* Filter Controls */}
        <FilterControls 
          onFilterChange={handleFilterChange}
          currentFilters={filters}
        />

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metricsData.map((metric, index) => (
            <MetricCard
              key={index}
              title={metric.title}
              value={metric.value}
              change={metric.change}
              changeType={metric.changeType}
              icon={metric.icon}
              description={metric.description}
              trend={metric.trend}
            />
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Trend Chart - Full Width on Mobile */}
          <div className="lg:col-span-2">
            <TrendChart 
              data={trendData}
              title="Detection Trends Over Time"
              height={400}
            />
          </div>

          {/* Source Distribution */}
          <SourceDistributionChart 
            data={sourceData}
            title="Content Source Distribution"
          />

          {/* Category Breakdown */}
          <CategoryBreakdownChart 
            data={categoryData}
            title="Content Category Analysis"
          />
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Real-time Updates */}
          <div className="lg:col-span-2">
            <RealtimeUpdates />
          </div>

          {/* Quick Stats */}
          <div className="bg-card rounded-lg border shadow-sm p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Avg Response Time</span>
                </div>
                <span className="text-sm font-medium text-foreground font-mono">0.8s</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="Database" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Data Processed</span>
                </div>
                <span className="text-sm font-medium text-foreground font-mono">2.4TB</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="Globe" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Global Coverage</span>
                </div>
                <span className="text-sm font-medium text-foreground font-mono">95%</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Threat Detection</span>
                </div>
                <span className="text-sm font-medium text-success font-mono">Active</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border">
              <Button
                variant="outline"
                fullWidth
                iconName="BarChart3"
                iconPosition="left"
                iconSize={16}
              >
                View Detailed Reports
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} FakeNews Detector. All rights reserved.</p>
            <div className="flex items-center space-x-4 mt-2 sm:mt-0">
              <span>Last updated: {new Date().toLocaleString()}</span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span>System Operational</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AnalyticsDashboard;