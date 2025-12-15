import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import LoginForm from './components/LoginForm';
import SocialLogin from './components/SocialLogin';
import ValueProposition from '../register/components/ValueProposition';
import TrustIndicators from '../register/components/TrustIndicators';

const Login = () => {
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
                <span>Instant Analysis</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Icon name="Shield" size={16} className="text-accent" />
                <span>94.8% Accuracy</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Icon name="Users" size={16} className="text-accent" />
                <span>50K+ Users</span>
              </div>
            </div>

            {/* Register Link */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">New to the platform?</span>
              <Link
                to="/register"
                className="text-sm font-medium text-accent hover:underline"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 lg:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Left Column - Login Form */}
          <div className="space-y-8">
            {/* Page Header */}
            <div className="text-center lg:text-left space-y-4">
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
                Welcome Back
              </h1>
              <p className="text-lg text-muted-foreground">
                Sign in to continue your fight against misinformation
              </p>
            </div>

            {/* Value Proposition - Mobile */}
            <div className="lg:hidden">
              <ValueProposition />
            </div>

            {/* Login Form */}
            <div className="bg-card rounded-xl border shadow-sm p-6 lg:p-8">
              <LoginForm />
            </div>

            {/* Social Login */}
            <div className="bg-card rounded-xl border shadow-sm p-6 lg:p-8">
              <SocialLogin />
            </div>

            {/* Trust Indicators - Mobile */}
            <div className="lg:hidden bg-card rounded-xl border shadow-sm p-6">
              <TrustIndicators />
            </div>
          </div>

          {/* Right Column - Platform Benefits & Trust Indicators */}
          <div className="hidden lg:block space-y-8">
            {/* Value Proposition - Desktop */}
            <div className="bg-card rounded-xl border shadow-sm p-8">
              <ValueProposition />
            </div>

            {/* Security Notice */}
            <div className="bg-card rounded-xl border shadow-sm p-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={20} className="text-success" />
                  <h3 className="text-lg font-semibold text-foreground">
                    Your Account is Secure
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  We use industry-standard security measures to protect your data and ensure your privacy while you analyze content.
                </p>
                <div className="grid grid-cols-1 gap-3 mt-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Lock" size={16} className="text-success" />
                    <span className="text-sm text-muted-foreground">End-to-end encryption</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Eye" size={16} className="text-success" />
                    <span className="text-sm text-muted-foreground">No tracking of analyzed content</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Database" size={16} className="text-success" />
                    <span className="text-sm text-muted-foreground">Secure cloud storage</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Indicators - Desktop */}
            <div className="bg-card rounded-xl border shadow-sm p-8">
              <TrustIndicators />
            </div>
          </div>
        </div>

        {/* Recent Activity Preview */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-accent/5 via-primary/5 to-accent/5 rounded-2xl border p-8 max-w-4xl mx-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2">
                <Icon name="TrendingUp" size={24} className="text-primary" />
                <h2 className="text-2xl font-semibold text-foreground">
                  Real-time Detection
                </h2>
              </div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our AI continuously learns from new misinformation patterns, providing you with the most up-to-date detection capabilities.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary font-mono">2.3M</div>
                  <div className="text-sm text-muted-foreground">Articles Analyzed Today</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary font-mono">847</div>
                  <div className="text-sm text-muted-foreground">Fake News Detected</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary font-mono">99.2%</div>
                  <div className="text-sm text-muted-foreground">Uptime This Month</div>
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
              © 2025 FakeNews Detector. All rights reserved.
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

export default Login;