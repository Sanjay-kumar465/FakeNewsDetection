import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DetectionTrendsChart = () => {
  const weeklyData = [
    { day: 'Mon', analyzed: 180, fake: 32, verified: 148, accuracy: 89 },
    { day: 'Tue', analyzed: 220, fake: 41, verified: 179, accuracy: 91 },
    { day: 'Wed', analyzed: 195, fake: 28, verified: 167, accuracy: 94 },
    { day: 'Thu', analyzed: 240, fake: 45, verified: 195, accuracy: 88 },
    { day: 'Fri', analyzed: 280, fake: 38, verified: 242, accuracy: 92 },
    { day: 'Sat', analyzed: 160, fake: 22, verified: 138, accuracy: 90 },
    { day: 'Sun', analyzed: 140, fake: 18, verified: 122, accuracy: 93 }
  ];

  const sourceData = [
    { source: 'Social Media', count: 450, accuracy: 87 },
    { source: 'News Sites', count: 320, accuracy: 94 },
    { source: 'Blogs', count: 180, accuracy: 82 },
    { source: 'Forums', count: 120, accuracy: 79 },
    { source: 'Messaging', count: 95, accuracy: 91 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-lg p-3">
          <p className="font-medium text-foreground mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-muted-foreground">{entry.dataKey}:</span>
              <span className="font-mono text-foreground">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Detection Trends</h2>
          <p className="text-sm text-muted-foreground">Weekly analysis patterns and accuracy metrics</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="Download">
            Export
          </Button>
          <Button variant="outline" size="sm" iconName="Settings">
            Configure
          </Button>
        </div>
      </div>

      {/* Weekly Analysis Chart */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-foreground mb-4">Weekly Analysis Volume</h3>
        <div className="w-full h-64" aria-label="Weekly Analysis Volume Bar Chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="day" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="verified" 
                stackId="a" 
                fill="var(--color-success)" 
                name="Verified"
                radius={[0, 0, 4, 4]}
              />
              <Bar 
                dataKey="fake" 
                stackId="a" 
                fill="var(--color-error)" 
                name="Fake/Suspicious"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Accuracy Trend Line */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-foreground mb-4">Accuracy Trend</h3>
        <div className="w-full h-48" aria-label="Accuracy Trend Line Chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="day" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                domain={[80, 100]}
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="accuracy" 
                stroke="var(--color-accent)" 
                strokeWidth={3}
                dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
                name="Accuracy %"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Source Breakdown */}
      <div>
        <h3 className="text-lg font-medium text-foreground mb-4">Source Analysis Breakdown</h3>
        <div className="space-y-3">
          {sourceData.map((source, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                  <Icon name="Globe" size={16} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{source.source}</p>
                  <p className="text-xs text-muted-foreground">{source.count} articles analyzed</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-lg font-semibold text-foreground">{source.accuracy}%</p>
                <p className="text-xs text-muted-foreground">accuracy</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="TrendingUp" size={16} />
            <span>Overall accuracy improved by 3.2% this week</span>
          </div>
          <span className="text-muted-foreground">Updated: July 14, 2025</span>
        </div>
      </div>
    </div>
  );
};

export default DetectionTrendsChart;