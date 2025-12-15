import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import InputModeToggle from './components/InputModeToggle';
import AnalysisInputPanel from './components/AnalysisInputPanel';
import RealTimeResults from './components/RealTimeResults';
import AdvancedOptionsPanel from './components/AdvancedOptionsPanel';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const TextAnalysis = () => {
  const navigate = useNavigate();
  const [inputMode, setInputMode] = useState('text');
  const [textContent, setTextContent] = useState('');
  const [urlContent, setUrlContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleModeChange = (mode) => {
    if (!isAnalyzing) {
      setInputMode(mode);
      // Clear content when switching modes
      if (mode === 'text') {
        setUrlContent('');
      } else {
        setTextContent('');
      }
    }
  };

  const handleAnalyze = async () => {
    const content = inputMode === 'text' ? textContent : urlContent;
    
    if (!content.trim()) return;

    setIsAnalyzing(true);
    
    try {
      // Simulate API call with realistic delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock analysis results
      const mockResults = {
        id: Date.now(),
        content: content,
        type: inputMode,
        timestamp: new Date().toISOString(),
        credibilityScore: Math.max(0.1, Math.min(0.95, 
          0.5 + (content.length / 1000) * 0.2 + Math.random() * 0.3
        )),
        sentiment: {
          positive: Math.random() * 0.4,
          neutral: 0.3 + Math.random() * 0.4,
          negative: Math.random() * 0.3
        },
        sourceReliability: Math.random() * 0.4 + 0.6,
        linguisticPatterns: {
          complexity: Math.random() * 0.5 + 0.5,
          bias: Math.random() * 0.3,
          quality: Math.random() * 0.3 + 0.7
        }
      };

      setAnalysisResults(mockResults);
      
      // Navigate to results page with analysis data
      navigate('/analysis-results', { 
        state: { 
          analysisData: mockResults,
          originalContent: content,
          inputType: inputMode
        } 
      });
      
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    if (inputMode === 'text') {
      setTextContent('');
    } else {
      setUrlContent('');
    }
    setAnalysisResults(null);
  };

  const handleSaveAnalysis = () => {
    // Mock save functionality
    console.log('Saving analysis...');
    // In real app, this would save to user's history
  };

  const handleExportReport = () => {
    // Mock export functionality
    console.log('Exporting report...');
    // In real app, this would generate and download a report
  };

  const currentContent = inputMode === 'text' ? textContent : urlContent;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <Breadcrumb />
        
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Text Analysis
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                Analyze news articles, social media posts, and text content for authenticity 
                using advanced AI-powered detection algorithms.
              </p>
            </div>
            <div className="hidden lg:flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Analysis Accuracy</p>
                <p className="text-2xl font-bold text-success">94.2%</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Icon name="Shield" size={24} className="text-accent" />
              </div>
            </div>
          </div>
        </div>

        {/* Input Mode Toggle */}
        <InputModeToggle
          activeMode={inputMode}
          onModeChange={handleModeChange}
          isAnalyzing={isAnalyzing}
        />

        {/* Advanced Options */}
        <AdvancedOptionsPanel
          isVisible={showAdvancedOptions}
          onToggle={() => setShowAdvancedOptions(!showAdvancedOptions)}
          isAnalyzing={isAnalyzing}
        />

        {/* Main Analysis Interface */}
        <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'lg:grid-cols-2'}`}>
          {/* Input Panel */}
          <div className={isMobile ? 'order-1' : ''}>
            <AnalysisInputPanel
              inputMode={inputMode}
              textContent={textContent}
              urlContent={urlContent}
              onTextChange={setTextContent}
              onUrlChange={setUrlContent}
              onAnalyze={handleAnalyze}
              isAnalyzing={isAnalyzing}
              onClear={handleClear}
            />
          </div>

          {/* Results Panel */}
          <div className={isMobile ? 'order-2' : ''}>
            <RealTimeResults
              content={currentContent}
              inputMode={inputMode}
              isAnalyzing={isAnalyzing}
              analysisResults={analysisResults}
              onSaveAnalysis={handleSaveAnalysis}
              onExportReport={handleExportReport}
            />
          </div>
        </div>

        {/* Quick Actions Footer */}
        <div className="mt-8 p-6 bg-card rounded-lg border shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-3">
              <Icon name="Zap" size={20} className="text-accent" />
              <div>
                <h3 className="font-medium text-foreground">Quick Actions</h3>
                <p className="text-sm text-muted-foreground">
                  Access frequently used analysis tools
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/analysis-history')}
                iconName="History"
                iconPosition="left"
              >
                View History
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/analytics-dashboard')}
                iconName="BarChart3"
                iconPosition="left"
              >
                Analytics
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/dashboard')}
                iconName="Home"
                iconPosition="left"
              >
                Dashboard
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TextAnalysis;