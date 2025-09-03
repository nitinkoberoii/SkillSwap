import React from 'react';
import { Helmet } from 'react-helmet';
import RegistrationForm from './components/RegistrationForm';
import TrustSignals from './components/TrustSignals';
import RegistrationBenefits from './components/RegistrationBenefits';

const UserRegistration = () => {
  return (
    <>
      <Helmet>
        <title>Create Account - SkillSwap Platform</title>
        <meta name="description" content="Join SkillSwap to connect with others for peer-to-peer skill exchange and learning. Create your free account and start your learning journey today." />
        <meta name="keywords" content="skill exchange, peer learning, create account, registration, SkillSwap" />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Main Registration Section */}
        <div className="pt-20 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center">
              {/* Registration Form */}
              <RegistrationForm />
              
              {/* Trust Signals */}
              <TrustSignals />
              
              {/* Registration Benefits */}
              <RegistrationBenefits />
            </div>
          </div>
        </div>

        {/* Footer Section */}
        <footer className="bg-card border-t border-border py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} SkillSwap Platform. All rights reserved.
              </p>
              <div className="flex items-center justify-center space-x-6 mt-4">
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  Privacy Policy
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  Terms of Service
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  Support
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default UserRegistration;