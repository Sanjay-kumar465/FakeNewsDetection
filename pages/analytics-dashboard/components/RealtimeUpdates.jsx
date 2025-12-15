import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const RealtimeUpdates = () => {
  const [updates, setUpdates] = useState([]);
  const [isConnected, setIsConnected] = useState(true);

  // Simulate real-time updates
  useEffect(() => {
    const generateUpdate = () => {
      const updateTypes = [
        {
          type: 'analysis',
          icon: 'Search',
          color: 'text-accent',
          messages: [
            'New analysis completed: News article verified',
            'URL analysis finished: Content flagged as suspicious',
            'Text analysis completed: High confidence verification',
            'Social media post analyzed: Misinformation detected'
          ]
        },
        {
          type: 'alert',
          icon: 'AlertTriangle',
          color: 'text-warning',
          messages: [
            'High-risk content detected in trending topics',
            'Unusual pattern detected in source credibility',
            'Spike in misinformation reports from region'
          ]
        },
        {
          type: 'system',
          icon: 'Activity',
          color: 'text-success',
          messages: [
            'System performance optimal',
            'Database sync completed',
            'Model accuracy updated: 94.7%'
          ]
        }
      ];

      const randomType = updateTypes[Math.floor(Math.random() * updateTypes.length)];
      const randomMessage = randomType.messages[Math.floor(Math.random() * randomType.messages.length)];

      return {
        id: Date.now(),
        type: randomType.type,
        icon: randomType.icon,
        color: randomType.color,
        message: randomMessage,
        timestamp: new Date().toLocaleTimeString()
      };
    };

    const interval = setInterval(() => {
      if (isConnected) {
        const newUpdate = generateUpdate();
        setUpdates(prev => [newUpdate, ...prev.slice(0, 9)]); // Keep last 10 updates
      }
    }, 3000);

    // Initial updates
    const initialUpdates = Array.from({ length: 5 }, generateUpdate);
    setUpdates(initialUpdates);

    return () => clearInterval(interval);
  }, [isConnected]);

  const toggleConnection = () => {
    setIsConnected(!isConnected);
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success' : 'bg-error'} animate-pulse`} />
          <h3 className="text-lg font-semibold text-foreground">Live Updates</h3>
        </div>
        <button
          onClick={toggleConnection}
          className={`text-xs px-2 py-1 rounded-full border ${
            isConnected 
              ? 'bg-success/10 text-success border-success/20' :'bg-error/10 text-error border-error/20'
          }`}
        >
          {isConnected ? 'Connected' : 'Disconnected'}
        </button>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto">
        {updates.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Icon name="Activity" size={24} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">No recent updates</p>
          </div>
        ) : (
          updates.map((update) => (
            <div
              key={update.id}
              className="flex items-start space-x-3 p-2 rounded-lg hover:bg-muted/50 transition-colors duration-200"
            >
              <Icon 
                name={update.icon} 
                size={16} 
                className={`mt-0.5 ${update.color}`} 
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{update.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{update.timestamp}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {updates.length > 0 && (
        <div className="mt-4 pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            Last updated: {new Date().toLocaleTimeString()}
          </p>
        </div>
      )}
    </div>
  );
};

export default RealtimeUpdates;