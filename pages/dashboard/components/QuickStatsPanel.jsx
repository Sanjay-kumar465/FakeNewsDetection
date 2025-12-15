import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickStatsPanel = () => {
  const quickStats = [
    {
      title: "Today\'s Analysis",
      value: "247",
      subtitle: "Articles processed",
      icon: "FileText",
      color: "text-primary",
      bgColor: "bg-primary/10",
      trend: "+18%",
      trendType: "positive"
    },
    {
      title: "Detection Rate",
      value: "94.2%",
      subtitle: "Accuracy achieved",
      icon: "Target",
      color: "text-success",
      bgColor: "bg-success/10",
      trend: "+2.1%",
      trendType: "positive"
    },
    {
      title: "False Alerts",
      value: "12",
      subtitle: "This week",
      icon: "AlertTriangle",
      color: "text-warning",
      bgColor: "bg-warning/10",
      trend: "-5",
      trendType: "positive"
    },
    {
      title: "Response Time",
      value: "0.8s",
      subtitle: "Average processing",
      icon: "Clock",
      color: "text-accent",
      bgColor: "bg-accent/10",
      trend: "-0.2s",
      trendType: "positive"
    }
  ];

  const systemStatus = [
    { label: "API Status", status: "operational", icon: "CheckCircle" },
    { label: "ML Models", status: "operational", icon: "Brain" },
    { label: "Database", status: "operational", icon: "Database" },
    { label: "Cache", status: "warning", icon: "HardDrive" }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Stats Cards */}
      <div className="bg-card rounded-lg border shadow-sm p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h2>
        <div className="space-y-4">
          {quickStats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${stat.bgColor}`}>
                  <Icon name={stat.icon} size={20} className={stat.color} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
                </div>
              </div>
              <div className={`text-xs font-medium ${
                stat.trendType === 'positive' ? 'text-success' : 'text-error'
              }`}>
                {stat.trend}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Status */}
      <div className="bg-card rounded-lg border shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">System Status</h2>
          <Button variant="ghost" size="sm" iconName="RefreshCw">
            Refresh
          </Button>
        </div>
        <div className="space-y-3">
          {systemStatus.map((system, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Icon name={system.icon} size={16} className="text-muted-foreground" />
                <span className="text-sm text-foreground">{system.label}</span>
              </div>
              <div className={`flex items-center space-x-1 ${getStatusColor(system.status)}`}>
                <Icon 
                  name={system.status === 'operational' ? 'CheckCircle' : 'AlertCircle'} 
                  size={14} 
                />
                <span className="text-xs font-medium capitalize">{system.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-lg border shadow-sm p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="space-y-3">
          <Link to="/text-analysis" className="block">
            <Button variant="outline" fullWidth iconName="Search" iconPosition="left">
              New Analysis
            </Button>
          </Link>
          <Link to="/analysis-history" className="block">
            <Button variant="outline" fullWidth iconName="History" iconPosition="left">
              View History
            </Button>
          </Link>
          <Link to="/analytics-dashboard" className="block">
            <Button variant="outline" fullWidth iconName="BarChart3" iconPosition="left">
              Analytics
            </Button>
          </Link>
        </div>
      </div>

      {/* Recent Notifications */}
      <div className="bg-card rounded-lg border shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          <Button variant="ghost" size="sm" iconName="Bell">
            View All
          </Button>
        </div>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-accent/10 rounded-lg">
            <Icon name="AlertTriangle" size={16} className="text-accent mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">High-risk content detected</p>
              <p className="text-xs text-muted-foreground">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-success/10 rounded-lg">
            <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Model accuracy improved</p>
              <p className="text-xs text-muted-foreground">5 hours ago</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-primary/10 rounded-lg">
            <Icon name="Info" size={16} className="text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Weekly report available</p>
              <p className="text-xs text-muted-foreground">1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickStatsPanel;