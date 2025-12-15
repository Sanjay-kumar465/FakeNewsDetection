import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const PlatformPreview = () => {
  const features = [
    {
      title: 'Real-time Analysis',
      description: 'Get instant results with our advanced NLP algorithms',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
    },
    {
      title: 'Comprehensive Dashboard',
      description: 'Track your analysis history and view detailed reports',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'
    },
    {
      title: 'Source Verification',
      description: 'Verify credibility of news sources and cross-reference facts',
      image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=250&fit=crop'
    }
  ];

  const capabilities = [
    {
      icon: 'Brain',
      title: 'AI-Powered Detection',
      description: 'Advanced machine learning models trained on millions of articles'
    },
    {
      icon: 'Globe',
      title: 'Multi-Source Analysis',
      description: 'Cross-reference information across multiple reliable sources'
    },
    {
      icon: 'TrendingUp',
      title: 'Trend Analysis',
      description: 'Identify misinformation patterns and emerging fake news trends'
    },
    {
      icon: 'Users',
      title: 'Community Verification',
      description: 'Leverage crowd-sourced fact-checking from verified users'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Platform Screenshots */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground">
          See FakeNews Detector in action
        </h3>
        <div className="space-y-6">
          {features.map((feature, index) => (
            <div key={index} className="space-y-3">
              <div className="relative overflow-hidden rounded-lg border shadow-sm">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="text-white font-medium mb-1">{feature.title}</h4>
                  <p className="text-white/90 text-sm">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Capabilities */}
      <div className="space-y-4">
        <h4 className="text-lg font-medium text-foreground">Key capabilities</h4>
        <div className="space-y-4">
          {capabilities.map((capability, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-card rounded-lg border">
              <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={capability.icon} size={20} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="font-medium text-foreground mb-1">
                  {capability.title}
                </h5>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {capability.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 border border-primary/20">
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center space-x-2">
            <Icon name="Sparkles" size={20} className="text-primary" />
            <h4 className="text-lg font-semibold text-foreground">
              Ready to start?
            </h4>
          </div>
          <p className="text-sm text-muted-foreground">
            Join the fight against misinformation with our powerful detection tools
          </p>
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Check" size={12} className="text-success" />
              <span>Free forever</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Check" size={12} className="text-success" />
              <span>No credit card</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Check" size={12} className="text-success" />
              <span>Instant access</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformPreview;