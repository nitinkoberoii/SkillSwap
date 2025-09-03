import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { label: 'Dashboard', path: '/user-dashboard', icon: 'LayoutDashboard' },
    { label: 'Profile', path: '/profile-management', icon: 'User' },
    { label: 'Search', path: '/skill-search-results', icon: 'Search' },
    { label: 'Matches', path: '/matches-overview', icon: 'Users' },
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const closeUserMenu = () => {
    setIsUserMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/user-dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Zap" size={20} color="white" />
            </div>
            <span className="text-xl font-semibold text-foreground">SkillSwap</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-2 ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </Link>
            ))}
          </nav>

          {/* Desktop User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleUserMenu}
                className="flex items-center space-x-2"
              >
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} />
                </div>
                <Icon name="ChevronDown" size={16} />
              </Button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={closeUserMenu}
                  />
                  <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-elevated z-20">
                    <div className="py-1">
                      <Link
                        to="/profile-management"
                        className="block px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-150"
                        onClick={closeUserMenu}
                      >
                        <div className="flex items-center space-x-2">
                          <Icon name="Settings" size={16} />
                          <span>Account Settings</span>
                        </div>
                      </Link>
                      <button
                        className="w-full text-left block px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-150"
                        onClick={() => {
                          closeUserMenu();
                          // Handle logout logic here
                        }}
                      >
                        <div className="flex items-center space-x-2">
                          <Icon name="LogOut" size={16} />
                          <span>Sign Out</span>
                        </div>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleUserMenu}
                className="flex items-center"
              >
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} />
                </div>
              </Button>

              {/* Mobile User Dropdown */}
              {isUserMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={closeUserMenu}
                  />
                  <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-elevated z-20">
                    <div className="py-1">
                      <Link
                        to="/profile-management"
                        className="block px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-150"
                        onClick={closeUserMenu}
                      >
                        <div className="flex items-center space-x-2">
                          <Icon name="Settings" size={16} />
                          <span>Account Settings</span>
                        </div>
                      </Link>
                      <button
                        className="w-full text-left block px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-150"
                        onClick={() => {
                          closeUserMenu();
                          // Handle logout logic here
                        }}
                      >
                        <div className="flex items-center space-x-2">
                          <Icon name="LogOut" size={16} />
                          <span>Sign Out</span>
                        </div>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="flex items-center"
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                  onClick={closeMobileMenu}
                >
                  <div className="flex items-center space-x-3">
                    <Icon name={item?.icon} size={20} />
                    <span>{item?.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;