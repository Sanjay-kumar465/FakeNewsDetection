import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendingAlertsCard = () => {
  const trendingAlerts = [
    {
      id: 1,
      title: "Cryptocurrency Scam Surge",
      description: "Increased fake investment schemes detected across social platforms",
      severity: "high",
      affectedSources: 247,
      detectionRate: 89,
      timestamp: "1 hour ago",
      category: "Financial Fraud"
    },
    {
      id: 2,
      title: "Health Misinformation Spike",
      description: "False medical claims about new treatments spreading rapidly",
      severity: "critical",
      affectedSources: 156,
      detectionRate: 94,
      timestamp: "3 hours ago",
      category: "Health"
    },
    {
      id: 3,
      title: "Political Deepfake Content",
      description: "AI-generated political content identified in multiple regions",
      severity: "medium",
      affectedSources: 89,
      detectionRate: 76,
      timestamp: "5 hours ago",
      category: "Politics"
    },
    {
      id: 4,
      title: "Celebrity Death Hoaxes",
      description: "Coordinated false celebrity death reports across platforms",
      severity: "medium",
      affectedSources: 134,
      detectionRate: 91,
      timestamp: "8 hours ago",
      category: "Entertainment"
    }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-error text-error-foreground';
      case 'high': return 'bg-warning text-warning-foreground';
      case 'medium': return 'bg-accent text-accent-foreground';
      case 'low': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return 'AlertTriangle';
      case 'high': return 'AlertCircle';
      case 'medium': return 'Info';
      case 'low': return 'CheckCircle';
      default: return 'Bell';
    }
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Trending Alerts</h2>
          <p className="text-sm text-muted-foreground">High-risk content patterns detected</p>
        </div>
        <Button variant="outline" size="sm" iconName="Bell" iconPosition="right">
          All Alerts
        </Button>
      </div>

      <div className="space-y-4">
        {trendingAlerts.map((alert) => (
          <div key={alert.id} className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-colors duration-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${getSeverityColor(alert.severity)}`}>
                  <Icon name={getSeverityIcon(alert.severity)} size={16} />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{alert.title}</h3>
                  <p className="text-xs text-muted-foreground">{alert.category}</p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
            </div>
            
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              {alert.description}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-xs">
                <div className="flex items-center space-x-1">
                  <Icon name="Globe" size={12} className="text-muted-foreground" />
                  <span className="font-mono">{alert.affectedSources}</span>
                  <span className="text-muted-foreground">sources</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Target" size={12} className="text-muted-foreground" />
                  <span className="font-mono">{alert.detectionRate}%</span>
                  <span className="text-muted-foreground">detected</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                
                 
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="Shield" size={16} />
            <span>Community protection active</span>
          </div>
          <Link to="/analytics-dashboard">
            <Button variant="ghost" size="sm" iconName="TrendingUp" iconPosition="right">
              View Trends
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TrendingAlertsCard;