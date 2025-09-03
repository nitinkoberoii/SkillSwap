import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserLogin from './pages/user-login';
import ProfileManagement from './pages/profile-management';
import UserDashboard from './pages/user-dashboard';
import SkillSearchResults from './pages/skill-search-results';
import UserRegistration from './pages/user-registration';
import MatchesOverview from './pages/matches-overview';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<MatchesOverview />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/profile-management" element={<ProfileManagement />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/skill-search-results" element={<SkillSearchResults />} />
        <Route path="/user-registration" element={<UserRegistration />} />
        <Route path="/matches-overview" element={<MatchesOverview />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
