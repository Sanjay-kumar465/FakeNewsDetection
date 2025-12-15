import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertNotifications = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'High Risk Content Spike',
      message: 'Detected 45% increase in flagged content in the last 2 hours',
      timestamp: '2 minutes ago',
      isRead: false
    },
    {
      id: 2,
      type: 'info',
      title: 'Weekly Report Available',
      message: 'Your weekly analytics report for July 7-14 is ready for download',
      timestamp: '1 hour ago',
      isRead: false
    },
    {
      id: 3,
      type: 'success',
      title: 'Accuracy Improvement',
      message: 'Detection accuracy has improved by 2.3% this week',
      timestamp: '3 hours ago',
      isRead: true
    }
  ]);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning': return 'AlertTriangle';
      case 'error': return 'AlertCircle';
      case 'success': return 'CheckCircle';
      default: return 'Info';
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      case 'success': return 'text-success';
      default: return 'text-accent';
    }
  };

  const markAsRead = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, isRead: true } : alert
    ));
  };

  const dismissAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const unreadCount = alerts.filter(alert => !alert.isRead).length;

  if (alerts.length === 0) return null;

  return (
    <div className="bg-card rounded-lg border shadow-sm p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Bell" size={20} className="text-foreground" />
          <h3 className="text-lg font-semibold text-foreground">Alerts</h3>
          {unreadCount > 0 && (
            <span className="bg-error text-error-foreground text-xs px-2 py-1 rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setAlerts(alerts.map(alert => ({ ...alert, isRead: true })))}
          iconName="Check"
          iconPosition="left"
          iconSize={14}
        >
          Mark All Read
        </Button>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`flex items-start space-x-3 p-3 rounded-lg border transition-colors duration-200 ${
              alert.isRead 
                ? 'bg-muted/30 border-border' :'bg-background border-accent/20'
            }`}
          >
            <Icon 
              name={getAlertIcon(alert.type)} 
              size={18} 
              className={getAlertColor(alert.type)} 
            />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className={`text-sm font-medium ${
                    alert.isRead ? 'text-muted-foreground' : 'text-foreground'
                  }`}>
                    {alert.title}
                  </h4>
                  <p className={`text-sm mt-1 ${
                    alert.isRead ? 'text-muted-foreground' : 'text-muted-foreground'
                  }`}>
                    {alert.message}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {alert.timestamp}
                  </p>
                </div>
                
                <div className="flex items-center space-x-1 ml-2">
                  {!alert.isRead && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => markAsRead(alert.id)}
                      title="Mark as read"
                      className="h-6 w-6"
                    >
                      <Icon name="Check" size={12} />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => dismissAlert(alert.id)}
                    title="Dismiss"
                    className="h-6 w-6"
                  >
                    <Icon name="X" size={12} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertNotifications;