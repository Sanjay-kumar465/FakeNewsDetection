import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentAnalysisCard = () => {
  const analysisStats = [
    {
      label: "Articles Analyzed",
      value: "1,247",
      change: "+12%",
      changeType: "positive",
      icon: "FileText"
    },
    {
      label: "Accuracy Rate",
      value: "94.2%",
      change: "+2.1%",
      changeType: "positive",
      icon: "Target"
    },
    {
      label: "False Positives",
      value: "3.8%",
      change: "-0.5%",
      changeType: "positive",
      icon: "AlertTriangle"
    },
    {
      label: "Processing Time",
      value: "0.8s",
      change: "-0.2s",
      changeType: "positive",
      icon: "Clock"
    }
  ];

  return (
    <div className="bg-card rounded-lg border shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Analysis Overview</h2>
          <p className="text-sm text-muted-foreground">Your detection performance summary</p>
        </div>
        <Link to="/analytics-dashboard">
          <Button variant="outline" size="sm" iconName="BarChart3" iconPosition="right">
            View Analytics
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analysisStats.map((stat, index) => (
          <div key={index} className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                <Icon name={stat.icon} size={16} className="text-primary" />
              </div>
              <div className={`flex items-center text-xs font-medium ${
                stat.changeType === 'positive' ? 'text-success' : 'text-error'
              }`}>
                <Icon 
                  name={stat.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'} 
                  size={12} 
                  className="mr-1" 
                />
                {stat.change}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-foreground font-mono">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Last updated: July 14, 2025 at 8:48 AM</span>
          <Button variant="ghost" size="sm" iconName="RefreshCw" iconPosition="left">
            Refresh
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecentAnalysisCard;