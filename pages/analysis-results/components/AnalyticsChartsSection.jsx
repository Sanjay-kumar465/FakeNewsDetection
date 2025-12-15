import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsChartsSection = ({ chartData }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeChart, setActiveChart] = useState('sentiment');

  // Mock data for charts
  const sentimentData = [
    { category: 'Positive', value: 32, color: '#059669' },
    { category: 'Neutral', value: 45, color: '#64748B' },
    { category: 'Negative', value: 23, color: '#DC2626' }
  ];

  const keywordData = [
    { word: 'Economic', frequency: 45 },
    { word: 'Policy', frequency: 38 },
    { word: 'Government', frequency: 32 },
    { word: 'Market', frequency: 28 },
    { word: 'Reform', frequency: 25 },
    { word: 'Impact', frequency: 22 },
    { word: 'Analysis', frequency: 18 },
    { word: 'Changes', frequency: 15 }
  ];

  const confidenceData = [
    { time: '0s', confidence: 0 },
    { time: '0.5s', confidence: 25 },
    { time: '1.0s', confidence: 45 },
    { time: '1.5s', confidence: 62 },
    { time: '2.0s', confidence: 74 },
    { time: '2.5s', confidence: 78 },
    { time: '3.0s', confidence: 76 }
  ];

  const chartTabs = [
    { id: 'sentiment', label: 'Sentiment Analysis', icon: 'Heart' },
    { id: 'keywords', label: 'Keyword Frequency', icon: 'Hash' },
    { id: 'confidence', label: 'Detection Confidence', icon: 'TrendingUp' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-lg p-3">
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-sm text-accent">
            {payload[0].name}: {payload[0].value}
            {activeChart === 'sentiment' ? '%' : activeChart === 'confidence' ? '%' : ''}
          </p>
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (activeChart) {
      case 'sentiment':
        return (
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        );

      case 'keywords':
        return (
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={keywordData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="word" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="frequency" fill="var(--color-accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );

      case 'confidence':
        return (
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={confidenceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="time" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  domain={[0, 100]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="confidence" 
                  stroke="var(--color-accent)" 
                  strokeWidth={3}
                  dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-card rounded-lg border shadow-sm">
      <div 
        className="flex items-center justify-between p-6 cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <Icon name="BarChart3" size={24} className="text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Analytics & Insights</h3>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          className="text-muted-foreground" 
        />
      </div>

      {isExpanded && (
        <div className="px-6 pb-6">
          {/* Chart Tabs */}
          <div className="flex space-x-1 mb-6 bg-muted rounded-lg p-1">
            {chartTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveChart(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activeChart === tab.id
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab.icon} size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Chart Container */}
          <div className="mb-6" aria-label={`${chartTabs.find(tab => tab.id === activeChart)?.label} Chart`}>
            {renderChart()}
          </div>

          {/* Chart Legend/Summary */}
          {activeChart === 'sentiment' && (
            <div className="grid grid-cols-3 gap-4 mb-4">
              {sentimentData.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm font-medium text-foreground">{item.category}</span>
                  </div>
                  <p className="text-lg font-semibold" style={{ color: item.color }}>
                    {item.value}%
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Insights */}
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Lightbulb" size={20} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground mb-1">Key Insights</h4>
                <div className="text-sm text-muted-foreground space-y-1">
                  {activeChart === 'sentiment' && (
                    <>
                      <p>• Content shows balanced sentiment with slight positive bias</p>
                      <p>• Neutral tone suggests factual reporting approach</p>
                      <p>• Limited emotional manipulation detected</p>
                    </>
                  )}
                  {activeChart === 'keywords' && (
                    <>
                      <p>• Economic and policy terms dominate the content</p>
                      <p>• Professional vocabulary suggests credible source</p>
                      <p>• Keyword distribution aligns with topic relevance</p>
                    </>
                  )}
                  {activeChart === 'confidence' && (
                    <>
                      <p>• Detection confidence stabilized at 76% after full analysis</p>
                      <p>• Initial uncertainty resolved through cross-referencing</p>
                      <p>• Confidence level indicates reliable assessment</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsChartsSection;