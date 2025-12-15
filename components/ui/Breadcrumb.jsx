import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = () => {
  const location = useLocation();
  
  const getBreadcrumbItems = () => {
    const path = location.pathname;
    
    const breadcrumbMap = {
      '/dashboard': [
        { label: 'Dashboard', path: '/dashboard', isActive: true }
      ],
      '/text-analysis': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Analyze', path: '/text-analysis', isActive: true }
      ],
      '/analysis-results': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Analyze', path: '/text-analysis', isActive: false },
        { label: 'Results', path: '/analysis-results', isActive: true }
      ],
      '/analysis-history': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'History', path: '/analysis-history', isActive: true }
      ],
      '/analytics-dashboard': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Analytics', path: '/analytics-dashboard', isActive: true }
      ],
      '/register': [
        { label: 'Register', path: '/register', isActive: true }
      ]
    };
    
    return breadcrumbMap[path] || [];
  };

  const breadcrumbItems = getBreadcrumbItems();

  if (breadcrumbItems.length <= 1) {
    return null;
  }

  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-1">
        {breadcrumbItems.map((item, index) => (
          <li key={item.path} className="flex items-center">
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={16} 
                className="mx-2 text-muted-foreground" 
              />
            )}
            {item.isActive ? (
              <span className="font-medium text-foreground" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="hover:text-foreground transition-colors duration-200"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;