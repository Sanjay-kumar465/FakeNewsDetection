import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const RecentActivityList = () => {
  const recentActivities = [
    {
      id: 1,
      title: "Breaking: New COVID-19 Variant Discovered",
      source: "healthnews.com",
      type: "url",
      credibilityScore: 85,
      status: "verified",
      timestamp: "2 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1584118624012-df056829fbd0?w=400&h=200&fit=crop",
      riskLevel: "low"
    },
    {
      id: 2,
      title: "Celebrity Death Hoax Spreads on Social Media",
      source: "Text Analysis",
      type: "text",
      credibilityScore: 15,
      status: "false",
      timestamp: "4 hours ago",
      thumbnail: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?w=400&h=200&fit=crop",
      riskLevel: "high"
    },
    {
      id: 3,
      title: "Economic Policy Changes Announced",
      source: "reuters.com",
      type: "url",
      credibilityScore: 92,
      status: "verified",
      timestamp: "6 hours ago",
      thumbnail: "https://images.pixabay.com/photo/2016/11/27/21/42/stock-1863880_1280.jpg?w=400&h=200&fit=crop",
      riskLevel: "low"
    },
    {
      id: 4,
      title: "Miracle Cure Claims Under Investigation",
      source: "Text Analysis",
      type: "text",
      credibilityScore: 28,
      status: "suspicious",
      timestamp: "8 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=200&fit=crop",
      riskLevel: "medium"
    },
    {
      id: 5,
      title: "Technology Breakthrough in AI Research",
      source: "techcrunch.com",
      type: "url",
      credibilityScore: 88,
      status: "verified",
      timestamp: "12 hours ago",
      thumbnail: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=400&h=200&fit=crop",
      riskLevel: "low"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'text-success';
      case 'false': return 'text-error';
      case 'suspicious': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified': return 'CheckCircle';
      case 'false': return 'XCircle';
      case 'suspicious': return 'AlertTriangle';
      default: return 'Clock';
    }
  };

  const getRiskLevelColor = (riskLevel) => {
    switch (riskLevel) {
      case 'low': return 'bg-success/10 text-success';
      case 'medium': return 'bg-warning/10 text-warning';
      case 'high': return 'bg-error/10 text-error';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Recent Activity</h2>
          <p className="text-sm text-muted-foreground">Latest analyzed content</p>
        </div>
        <Link to="/analysis-history">
          <Button variant="outline" size="sm" iconName="History" iconPosition="right">
            View All
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {recentActivities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors duration-200">
            <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden">
              <Image
                src={activity.thumbnail}
                alt={activity.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-5">
                  {activity.title}
                </h3>
                <div className="flex items-center space-x-2 ml-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRiskLevelColor(activity.riskLevel)}`}>
                    {activity.riskLevel.charAt(0).toUpperCase() + activity.riskLevel.slice(1)}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                <div className="flex items-center space-x-1">
                  <Icon name={activity.type === 'url' ? 'Link' : 'FileText'} size={12} />
                  <span>{activity.source}</span>
                </div>
                <span>•</span>
                <span>{activity.timestamp}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`flex items-center space-x-1 ${getStatusColor(activity.status)}`}>
                    <Icon name={getStatusIcon(activity.status)} size={14} />
                    <span className="text-xs font-medium capitalize">{activity.status}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Target" size={12} className="text-muted-foreground" />
                    <span className="text-xs font-mono">{activity.credibilityScore}%</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" iconName="RotateCcw" iconPosition="left">
                    Re-analyze
                  </Button>
                  <Button variant="ghost" size="sm" iconName="ExternalLink">
                    View
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border text-center">
        <Link to="/analysis-history">
          <Button variant="outline" iconName="ArrowRight" iconPosition="right">
            View Complete History
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default RecentActivityList;