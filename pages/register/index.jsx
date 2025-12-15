import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import RegistrationForm from './components/RegistrationForm';
import SocialRegistration from './components/SocialRegistration';
import ValueProposition from './components/ValueProposition';
import TrustIndicators from './components/TrustIndicators';
import PlatformPreview from './components/PlatformPreview';

const Register = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 shadow-sm">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Icon name="Shield" size={20} color="white" />
              </div>
              <span className="text-xl font-semibold text-foreground">
                FakeNews Detector
              </span>
            </Link>

            {/* Header Benefits */}
            <div className="hidden md:flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Icon name="Zap" size={16} className="text-accent" />
                <span>Free Analysis Tools</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Icon name="History" size={16} className="text-accent" />
                <span>Personal History Tracking</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Icon name="Shield" size={16} className="text-accent" />
                <span>94.8% Accuracy</span>
              </div>
            </div>

            {/* Login Link */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">Already have an account?</span>
              <Link
                to="/login"
                className="text-sm font-medium text-accent hover:underline"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 lg:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Left Column - Registration Form */}
          <div className="space-y-8">
            {/* Page Header */}
            <div className="text-center lg:text-left space-y-4">
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
                Create Your Account
              </h1>
              <p className="text-lg text-muted-foreground">
                Join thousands of users fighting misinformation with AI-powered detection tools
              </p>
            </div>

            {/* Value Proposition - Mobile */}
            <div className="lg:hidden">
              <ValueProposition />
            </div>

            {/* Registration Form */}
            <div className="bg-card rounded-xl border shadow-sm p-6 lg:p-8">
              <RegistrationForm />
            </div>

            {/* Social Registration */}
            <div className="bg-card rounded-xl border shadow-sm p-6 lg:p-8">
              <SocialRegistration />
            </div>

            {/* Trust Indicators - Mobile */}
            <div className="lg:hidden bg-card rounded-xl border shadow-sm p-6">
              <TrustIndicators />
            </div>
          </div>

          {/* Right Column - Platform Preview & Trust Indicators */}
          <div className="hidden lg:block space-y-8">
            {/* Value Proposition - Desktop */}
            <div className="bg-card rounded-xl border shadow-sm p-8">
              <ValueProposition />
            </div>

            {/* Platform Preview */}
            <div className="bg-card rounded-xl border shadow-sm p-8">
              <PlatformPreview />
            </div>

            {/* Trust Indicators - Desktop */}
            <div className="bg-card rounded-xl border shadow-sm p-8">
              <TrustIndicators />
            </div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-2xl border p-8 max-w-4xl mx-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2">
                <Icon name="Users" size={24} className="text-primary" />
                <h2 className="text-2xl font-semibold text-foreground">
                  Join the Community
                </h2>
              </div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Be part of a growing community of journalists, researchers, and concerned citizens 
                working together to combat misinformation and promote media literacy.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary font-mono">50K+</div>
                  <div className="text-sm text-muted-foreground">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary font-mono">2M+</div>
                  <div className="text-sm text-muted-foreground">Articles Analyzed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary font-mono">94.8%</div>
                  <div className="text-sm text-muted-foreground">Detection Accuracy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-16">
        <div className="container mx-auto px-4 lg:px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
                  <Icon name="Shield" size={16} color="white" />
                </div>
                <span className="font-semibold text-foreground">FakeNews Detector</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Fighting misinformation with AI-powered detection and analysis tools.
              </p>
            </div>
            
            <div>
              <h4 className="font-medium text-foreground mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Features</a></li>
                <li><a href="#" className="hover:text-foreground">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground">API</a></li>
                <li><a href="#" className="hover:text-foreground">Documentation</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-foreground mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
                <li><a href="#" className="hover:text-foreground">Careers</a></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-foreground mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-foreground">GDPR</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} FakeNews Detector. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Icon name="Twitter" size={18} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Icon name="Facebook" size={18} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Icon name="Linkedin" size={18} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Icon name="Github" size={18} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Register;