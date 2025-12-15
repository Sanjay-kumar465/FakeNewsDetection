import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustIndicators = () => {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Investigative Journalist',
      company: 'Reuters',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9e0e4e0?w=64&h=64&fit=crop&crop=face',
      quote: 'This tool has become essential for fact-checking in our newsroom. The accuracy is impressive.'
    },
    {
      name: 'Dr. Michael Rodriguez',
      role: 'Media Studies Professor',
      company: 'Stanford University',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
      quote: 'We use this platform to teach students about media literacy and misinformation detection.'
    }
  ];

  const partnerships = [
    {
      name: 'MIT Media Lab',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=120&h=40&fit=crop'
    },
    {
      name: 'Columbia Journalism School',
      logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=40&fit=crop'
    },
    {
      name: 'Reuters Institute',
      logo: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=120&h=40&fit=crop'
    }
  ];

  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Encrypted',
      description: 'End-to-end encryption'
    },
    {
      icon: 'Lock',
      title: 'GDPR Compliant',
      description: 'Privacy protected'
    },
    {
      icon: 'Award',
      title: 'SOC 2 Certified',
      description: 'Security audited'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Testimonials */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-foreground">Trusted by professionals</h4>
        <div className="space-y-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card rounded-lg p-4 border shadow-sm">
              <div className="flex items-start space-x-3">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-2 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="text-xs font-medium text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Academic Partnerships */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Academic partnerships</h4>
        <div className="grid grid-cols-1 gap-2">
          {partnerships.map((partner, index) => (
            <div key={index} className="flex items-center justify-center p-3 bg-muted/30 rounded-lg">
              <Image
                src={partner.logo}
                alt={partner.name}
                className="h-6 object-contain opacity-70"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Security Features */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Security & compliance</h4>
        <div className="grid grid-cols-1 gap-2">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3 p-2">
              <div className="flex-shrink-0 w-6 h-6 bg-success/10 rounded-full flex items-center justify-center">
                <Icon name={feature.icon} size={12} className="text-success" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground">
                  {feature.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-accent/5 to-primary/5 rounded-lg p-4 border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-lg font-semibold text-foreground font-mono">50K+</p>
            <p className="text-xs text-muted-foreground">Active Users</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground font-mono">2M+</p>
            <p className="text-xs text-muted-foreground">Articles Analyzed</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground font-mono">94.8%</p>
            <p className="text-xs text-muted-foreground">Accuracy Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustIndicators;