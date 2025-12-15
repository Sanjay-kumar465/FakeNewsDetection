import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import { ThemeProvider } from "contexts/ThemeContext";
// Add your imports here
import Login from "pages/login";
import Register from "pages/register";
import TextAnalysis from "pages/text-analysis";
import Dashboard from "pages/dashboard";
import AnalyticsDashboard from "pages/analytics-dashboard";
import AnalysisHistory from "pages/analysis-history";
import AnalysisResults from "pages/analysis-results";
import NotFound from "pages/NotFound";

const Routes = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ErrorBoundary>
          <ScrollToTop />
          <RouterRoutes>
            {/* Define your routes here */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/text-analysis" element={<TextAnalysis />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analytics-dashboard" element={<AnalyticsDashboard />} />
            <Route path="/analysis-history" element={<AnalysisHistory />} />
            <Route path="/analysis-results" element={<AnalysisResults />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </ErrorBoundary>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default Routes;