import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';


const SocialRegistration = () => {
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

  const handleSocialRegister = async (provider) => {
    setLoadingProvider(provider.id);
    
    // Simulate social registration process
    setTimeout(() => {
      setLoadingProvider(null);
      // Simulate successful social registration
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
          <span className="px-2 bg-background text-muted-foreground">Or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {socialProviders.map((provider) => (
          <Button
            key={provider.id}
            variant="outline"
            onClick={() => handleSocialRegister(provider)}
            loading={loadingProvider === provider.id}
            disabled={loadingProvider !== null}
            iconName={provider.icon}
            iconPosition="left"
            className={`${provider.color} justify-center`}
          >
            {loadingProvider === provider.id 
              ? `Connecting to ${provider.name}...` 
              : `Continue with ${provider.name}`
            }
          </Button>
        ))}
      </div>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <a href="/login" className="text-accent hover:underline font-medium">
            Sign in here
          </a>
        </p>
      </div>
    </div>
  );
};

export default SocialRegistration;