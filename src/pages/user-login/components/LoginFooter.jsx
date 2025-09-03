import React from 'react';
import { Link } from 'react-router-dom';

const LoginFooter = () => {
  return (
    <div className="mt-8 space-y-4">
      {/* Forgot Password Link */}
      <div className="text-center">
        <button className="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
          Forgot your password?
        </button>
      </div>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-background text-muted-foreground">or</span>
        </div>
      </div>

      {/* Sign Up Link */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          New to SkillSwap?{' '}
          <Link 
            to="/user-registration" 
            className="text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Create an account
          </Link>
        </p>
      </div>

      {/* Demo Credentials Info */}
      <div className="mt-6 p-4 bg-muted rounded-lg">
        <p className="text-xs text-muted-foreground text-center mb-2">Demo Credentials:</p>
        <div className="text-xs text-muted-foreground space-y-1">
          <p><strong>Email:</strong> john.doe@skillswap.com</p>
          <p><strong>Password:</strong> password123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginFooter;