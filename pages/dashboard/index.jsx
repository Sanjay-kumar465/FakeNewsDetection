import React from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickAnalysisWidget from '../../components/ui/QuickAnalysisWidget';
import RecentAnalysisCard from './components/RecentAnalysisCard';
import RecentActivityList from './components/RecentActivityList';
import TrendingAlertsCard from './components/TrendingAlertsCard';
import DetectionTrendsChart from './components/DetectionTrendsChart';
import QuickStatsPanel from './components/QuickStatsPanel';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <Breadcrumb />
        
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back to FakeNews Detector
          </h1>
          <p className="text-muted-foreground">
            Monitor your detection activities and stay updated with the latest misinformation trends.
          </p>
        </div>

        {/* Mobile Layout - Stacked Cards */}
        <div className="lg:hidden space-y-6">
          <RecentAnalysisCard />
          <QuickAnalysisWidget />
          <RecentActivityList />
          <TrendingAlertsCard />
          <DetectionTrendsChart />
        </div>

        {/* Desktop Layout - Three Column Grid */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-6">
          {/* Left Sidebar - Quick Stats and Actions */}
          <div className="lg:col-span-3">
            <QuickStatsPanel />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-6 space-y-6">
            <RecentAnalysisCard />
            <QuickAnalysisWidget />
            <RecentActivityList />
            <DetectionTrendsChart />
          </div>

          {/* Right Panel - Trending and Alerts */}
          <div className="lg:col-span-3 space-y-6">
            <TrendingAlertsCard />
            
            {/* Additional Info Panel */}
            <div className="bg-card rounded-lg border shadow-sm p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Platform Insights</h3>
              <div className="space-y-4">
                <div className="p-4 bg-primary/10 rounded-lg">
                  <h4 className="font-medium text-primary mb-2">Community Impact</h4>
                  <p className="text-sm text-muted-foreground">
                    Your analyses have helped verify 1,247 articles this month, contributing to community safety.
                  </p>
                </div>
                <div className="p-4 bg-success/10 rounded-lg">
                  <h4 className="font-medium text-success mb-2">Accuracy Achievement</h4>
                  <p className="text-sm text-muted-foreground">
                    Maintained 94.2% accuracy rate, exceeding the platform average by 8.3%.
                  </p>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <h4 className="font-medium text-accent mb-2">Weekly Goal</h4>
                  <p className="text-sm text-muted-foreground">
                    247/300 articles analyzed this week. Keep up the great work!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-foreground font-mono">15,247</p>
              <p className="text-sm text-muted-foreground">Total Analyses</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground font-mono">94.2%</p>
              <p className="text-sm text-muted-foreground">Overall Accuracy</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground font-mono">2,847</p>
              <p className="text-sm text-muted-foreground">Fake News Detected</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground font-mono">0.8s</p>
              <p className="text-sm text-muted-foreground">Avg Response Time</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;