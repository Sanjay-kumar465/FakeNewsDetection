import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import CredibilityScoreCard from './components/CredibilityScoreCard';
import ContentAnalysisSection from './components/ContentAnalysisSection';
import SourceVerificationSection from './components/SourceVerificationSection';
import SimilarArticlesSection from './components/SimilarArticlesSection';
import AnalyticsChartsSection from './components/AnalyticsChartsSection';
import ActionButtonsSection from './components/ActionButtonsSection';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AnalysisResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [analysisData, setAnalysisData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get analysis data from navigation state or generate mock data
    const stateData = location.state;
    
    if (!stateData) {
      // If no state data, redirect to text analysis
      navigate('/text-analysis');
      return;
    }

    // Simulate processing time
    setTimeout(() => {
      const mockAnalysisData = {
        content: stateData.content || "Sample news article content for analysis...",
        type: stateData.type || 'text',
        timestamp: stateData.timestamp || new Date().toISOString(),
        credibilityScore: 76,
        confidence: 82,
        riskLevel: 'medium',
        analysisId: 'ANL-' + Date.now(),
        processingTime: 2.8,
        sourcesChecked: 12,
        similarArticlesFound: 4,
        detectionMetrics: {
          linguisticPatterns: 72,
          factualConsistency: 68,
          emotionalManipulation: 45,
          sourceAttribution: 58
        },
        sourceVerification: {
          publisherCredibility: 78,
          domainAuthority: 85,
          crossReferenceValidation: 62,
          authorVerification: 71
        }
      };

      setAnalysisData(mockAnalysisData);
      setIsLoading(false);
    }, 1500);
  }, [location.state, navigate]);

  const handleAction = (actionType, data) => {
    console.log('Action performed:', actionType, data);
    
    switch (actionType) {
      case 'bookmark':
        // Handle bookmark action
        break;
      case 'export':
        // Handle export action
        break;
      case 'share':
        // Handle share action
        break;
      case 'review_request':
        // Handle review request
        break;
      default:
        break;
    }
  };

  const handleNewAnalysis = () => {
    navigate('/text-analysis');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Analyzing Content</h2>
            <p className="text-muted-foreground">Please wait while we process your request...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!analysisData) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <Icon name="AlertCircle" size={48} className="text-error mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Analysis Not Found</h2>
            <p className="text-muted-foreground mb-4">
              The analysis results could not be loaded. Please try again.
            </p>
            <Button onClick={handleNewAnalysis} iconName="Plus" iconPosition="left">
              Start New Analysis
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <Breadcrumb />
        
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Analysis Results</h1>
            <p className="text-muted-foreground">
              Comprehensive fake news detection analysis completed on {new Date(analysisData.timestamp).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
          
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={handleNewAnalysis}
              iconName="Plus"
              iconPosition="left"
            >
              New Analysis
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/analysis-history')}
              iconName="History"
              iconPosition="left"
            >
              View History
            </Button>
          </div>
        </div>

        {/* Analysis ID and Quick Info */}
        <div className="bg-muted/30 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <p className="text-sm text-muted-foreground">Analysis ID</p>
                <p className="font-mono text-sm font-medium text-foreground">{analysisData.analysisId}</p>
              </div>
              <div className="h-8 w-px bg-border"></div>
              <div>
                <p className="text-sm text-muted-foreground">Content Type</p>
                <p className="text-sm font-medium text-foreground capitalize">
                  {analysisData.type} Analysis
                </p>
              </div>
              <div className="h-8 w-px bg-border"></div>
              <div>
                <p className="text-sm text-muted-foreground">Processing Time</p>
                <p className="text-sm font-medium text-foreground">{analysisData.processingTime}s</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {new Date(analysisData.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Analysis */}
          <div className="lg:col-span-2 space-y-6">
            {/* Credibility Score Card */}
            <CredibilityScoreCard
              score={analysisData.credibilityScore}
              confidence={analysisData.confidence}
              riskLevel={analysisData.riskLevel}
              analysisType={analysisData.type}
            />

            {/* Content Analysis */}
            <ContentAnalysisSection analysisData={analysisData} />

            {/* Source Verification */}
            <SourceVerificationSection sourceData={analysisData.sourceVerification} />

            {/* Analytics Charts */}
            <AnalyticsChartsSection chartData={analysisData} />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Action Buttons */}
            <ActionButtonsSection
              analysisData={analysisData}
              onAction={handleAction}
            />

            {/* Similar Articles */}
            <SimilarArticlesSection similarArticles={analysisData.similarArticlesFound} />

            {/* Educational Info */}
            <div className="bg-card rounded-lg border shadow-sm p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Icon name="GraduationCap" size={24} className="text-accent" />
                <h3 className="text-lg font-semibold text-foreground">Understanding Results</h3>
              </div>
              
              <div className="space-y-4 text-sm text-muted-foreground">
                <div>
                  <h4 className="font-medium text-foreground mb-1">Credibility Score</h4>
                  <p>Indicates overall trustworthiness based on multiple factors including source reliability, content analysis, and cross-verification.</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-foreground mb-1">Confidence Level</h4>
                  <p>Represents how certain our AI model is about the analysis results. Higher confidence indicates more reliable assessment.</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-foreground mb-1">Risk Assessment</h4>
                  <p>Categorizes potential misinformation risk to help you make informed decisions about content sharing and consumption.</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-card rounded-lg border shadow-sm p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Search"
                  iconPosition="left"
                  onClick={() => navigate('/text-analysis')}
                >
                  Analyze Another Article
                </Button>
                
                <Button
                  variant="outline"
                  fullWidth
                  iconName="BarChart3"
                  iconPosition="left"
                  onClick={() => navigate('/analytics-dashboard')}
                >
                  View Analytics Dashboard
                </Button>
                
                <Button
                  variant="outline"
                  fullWidth
                  iconName="History"
                  iconPosition="left"
                  onClick={() => navigate('/analysis-history')}
                >
                  Browse Analysis History
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 pt-6 border-t border-border">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <p>
              Analysis powered by advanced NLP algorithms and machine learning models.
            </p>
            <p>
              © {new Date().getFullYear()} FakeNews Detector. All rights reserved.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AnalysisResults;