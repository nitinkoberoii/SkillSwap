import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationBenefits = () => {
  const benefits = [
    {
      icon: 'BookOpen',
      title: 'Learn New Skills',
      description: 'Access a wide range of skills from cooking to coding, taught by real people with real experience.'
    },
    {
      icon: 'Users',
      title: 'Teach & Share',
      description: 'Share your expertise with others and build meaningful connections in your community.'
    },
    {
      icon: 'Target',
      title: 'Perfect Matches',
      description: 'Our smart matching system connects you with the right people based on your interests and goals.'
    },
    {
      icon: 'Calendar',
      title: 'Flexible Learning',
      description: 'Learn at your own pace with flexible scheduling that fits your busy lifestyle.'
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-16">
      <div className="text-center mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-4">Start Your Learning Journey Today</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Join thousands of learners and teachers who are already sharing skills and building connections through SkillSwap.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {benefits?.map((benefit, index) => (
          <div key={index} className="flex items-start space-x-4 p-6 bg-card rounded-lg border border-border">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name={benefit?.icon} size={24} color="var(--color-primary)" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">{benefit?.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit?.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 bg-primary/5 rounded-lg p-8 border border-primary/10">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Sparkles" size={32} color="white" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">Ready to Get Started?</h3>
          <p className="text-muted-foreground mb-6">
            Create your free account now and discover the skills waiting for you in our community.
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Icon name="Check" size={16} color="var(--color-success)" />
              <span>100% Free to Join</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Check" size={16} color="var(--color-success)" />
              <span>No Credit Card Required</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Check" size={16} color="var(--color-success)" />
              <span>Start Learning Immediately</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationBenefits;