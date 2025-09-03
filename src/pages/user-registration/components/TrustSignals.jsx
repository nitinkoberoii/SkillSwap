import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Secured',
      description: 'Your data is encrypted and protected'
    },
    {
      icon: 'Users',
      title: 'Verified Community',
      description: 'Join thousands of verified learners'
    },
    {
      icon: 'Lock',
      title: 'Privacy Protected',
      description: 'We never share your personal information'
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-12">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-foreground mb-2">Why Choose SkillSwap?</h2>
        <p className="text-muted-foreground">Join a secure and trusted learning community</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {trustFeatures?.map((feature, index) => (
          <div key={index} className="bg-card rounded-lg p-6 border border-border text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name={feature?.icon} size={24} color="var(--color-primary)" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">{feature?.title}</h3>
            <p className="text-sm text-muted-foreground">{feature?.description}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center mt-8 space-x-4">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Shield" size={16} color="var(--color-success)" />
          <span>SSL Certificate</span>
        </div>
        <div className="w-1 h-1 bg-muted-foreground rounded-full" />
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="CheckCircle" size={16} color="var(--color-success)" />
          <span>GDPR Compliant</span>
        </div>
        <div className="w-1 h-1 bg-muted-foreground rounded-full" />
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Users" size={16} color="var(--color-success)" />
          <span>5,000+ Members</span>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;