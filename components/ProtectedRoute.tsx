// components/ProtectedRoute.tsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppStore } from '../src/store';
import { UserRole } from '../types';

interface ProtectedRouteProps {
  children: React.ReactElement;
  allowedRoles?: UserRole[]; // Optional: specify which roles can access this route
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const token = useAppStore((state) => state.token);
  const loggedInUserRole = useAppStore((state) => state.loggedInUserRole);
  const location = useLocation();

  console.log('ProtectedRoute state:', { token, loggedInUserRole });



  // 1. Check for token
  if (!token || !loggedInUserRole) {
    // If no token, redirect to login page
    // Pass the original location in state so we can redirect back after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. (Optional) Check if the user's role is allowed
  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(loggedInUserRole)) {
    // If user's role is not allowed, redirect to a default or 'unauthorized' page
    // For now, redirecting them to their default role-based page
    let defaultPath = '/';
    switch (loggedInUserRole) {
      case UserRole.TEACHER:
        defaultPath = '/manage-grades';
        break;
      case UserRole.PARENT:
        defaultPath = '/view-progress';
        break;
      case UserRole.ADMIN:
        defaultPath = '/admin-dashboard';
        break;
      case UserRole.DEVELOPER:
        defaultPath = '/developer-tools';
        break;
    }
    return <Navigate to={defaultPath} replace />;
  }

  // 3. If all checks pass, render the requested component
  return children;
};

export default ProtectedRoute;
