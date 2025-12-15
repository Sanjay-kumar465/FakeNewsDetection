import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const SocialLogin = () => {
  const navigate = useNavigate();
  const [loadingProvider, setLoadingProvider] = useState(null);

  const socialProviders = [
    {
      id: 'google',
      name: 'Google',
      icon: 'Chrome',
      color: 'bg-white hover:bg-gray-50 text-gray-900 border border-border'
    },
    {
      id: 'facebook',
      name: 'Facebook',
      icon: 'Facebook',
      color: 'bg-blue-600 hover:bg-blue-700 text-white'
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: 'Twitter',
      color: 'bg-sky-500 hover:bg-sky-600 text-white'
    }
  ];

  const handleSocialLogin = async (provider) => {
    setLoadingProvider(provider.id);
    
    // Simulate social login process
    setTimeout(() => {
      setLoadingProvider(null);
      // Simulate successful social login
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-background text-muted-foreground">Or sign in with</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {socialProviders.map((provider) => (
          <Button
            key={provider.id}
            variant="outline"
            onClick={() => handleSocialLogin(provider)}
            loading={loadingProvider === provider.id}
            disabled={loadingProvider !== null}
            iconName={provider.icon}
            iconPosition="left"
            className={`${provider.color} justify-center`}
          >
            {loadingProvider === provider.id 
              ? `Signing in with ${provider.name}...` 
              : `Sign in with ${provider.name}`
            }
          </Button>
        ))}
      </div>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          By signing in, you agree to our{' '}
          <a href="#" className="text-accent hover:underline">
            Terms of Service
          </a>
          {' '}and{' '}
          <a href="#" className="text-accent hover:underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default SocialLogin;