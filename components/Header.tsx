// components/Header.tsx
import React from 'react';
import { UserRole } from '../types';
import { APP_TITLE } from '../constants';

interface HeaderProps {
  loggedInUserRole: UserRole; // Changed from currentUserRole, as this is the authenticated role
  onLogout: () => void; // New prop for logout functionality
}

/**
 * `Header` component for displaying the application title and providing logout functionality.
 * @param {HeaderProps} props - The props for the Header component.
 * @param {UserRole} props.loggedInUserRole - The user role established at login.
 * @param {() => void} props.onLogout - Callback function to log out the user.
 */
const Header: React.FC<HeaderProps> = ({ loggedInUserRole, onLogout }) => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4 shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center">
        <h1 className="text-2xl font-bold mb-2 sm:mb-0">{APP_TITLE}</h1>
        <div className="flex items-center space-x-4">
          <span className="text-lg font-medium" aria-live="polite">Rol Actual: {loggedInUserRole}</span>
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-red-500 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75"
            aria-label="Cerrar Sesión"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;