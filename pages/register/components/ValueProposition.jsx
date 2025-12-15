import React from 'react';
import Icon from '../../../components/AppIcon';

const ValueProposition = () => {
  const benefits = [
    {
      icon: 'Search',
      title: 'Unlimited Analysis',
      description: 'Analyze unlimited articles, social media posts, and text content with our advanced AI'
    },
    {
      icon: 'BarChart3',
      title: 'Personal Dashboard',
      description: 'Track your analysis history, view trends, and access detailed reports anytime'
    },
    {
      icon: 'Bookmark',
      title: 'Smart Bookmarking',
      description: 'Save and organize flagged content for future reference and comparison'
    },
    {
      icon: 'Shield',
      title: 'Real-time Detection',
      description: 'Get instant fake news probability scores with detailed credibility analysis'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-foreground">
          Join thousands of users fighting misinformation
        </h3>
        <p className="text-sm text-muted-foreground">
          Get access to professional-grade fake news detection tools
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50">
            <div className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name={benefit.icon} size={16} className="text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground mb-1">
                {benefit.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="Zap" size={16} className="text-accent" />
          <span className="text-sm font-medium text-accent">Free Forever</span>
        </div>
        <p className="text-xs text-muted-foreground">
          No credit card required. Start analyzing content immediately after registration.
        </p>
      </div>
    </div>
  );
};

export default ValueProposition;