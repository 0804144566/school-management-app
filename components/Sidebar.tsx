// components/Sidebar.tsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppView, UserRole } from '../types';

interface SidebarProps {
  currentUserRole: UserRole;
}

/**
 * `Sidebar` component for navigation based on the user's role.
 * @param {SidebarProps} props - The props for the Sidebar component.
 * @param {UserRole} props.currentUserRole - The currently active user role.
 */
const Sidebar: React.FC<SidebarProps> = ({ currentUserRole }) => {
  const location = useLocation();

  const navItems = {
    [UserRole.TEACHER]: [
      { view: AppView.MANAGE_GRADES, label: 'Gestionar Notas', path: '/manage-grades' },
      { view: AppView.MANAGE_ATTENDANCE, label: 'Gestionar Asistencia', path: '/add-attendance' },
      { view: AppView.MANAGE_STUDENTS, label: 'Gestionar Estudiantes', path: '/manage-students' },
      { view: AppView.TEACHER_CHECKLIST, label: 'Mi Checklist Diario', path: '/teacher-checklist' },
      { view: AppView.GRADE_MANAGER, label: 'Gestionar Evaluaciones Detalladas', path: '/grade-manager' },
    ],
    [UserRole.PARENT]: [
      { view: AppView.VIEW_PROGRESS, label: 'Ver Progreso del Hijo', path: '/view-progress' },
    ],
    [UserRole.ADMIN]: [
      { view: AppView.ADMIN_DASHBOARD, label: 'Dashboard de Administración', path: '/admin-dashboard' },
    ],
    [UserRole.DEVELOPER]: [
      { view: AppView.DEVELOPER_TOOLS, label: 'Herramientas de Desarrollador', path: '/developer-tools' },
    ],
  };

  const currentNavItems = navItems[currentUserRole] || [];

  return (
    <aside className="w-64 bg-gray-800 text-white p-4 shadow-lg flex-shrink-0">
      <nav className="space-y-2">
        {currentNavItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block w-full text-left py-2 px-4 rounded-lg transition duration-200 ease-in-out
              ${location.pathname === item.path ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-blue-500 hover:text-white text-gray-300'}`}
            aria-current={location.pathname === item.path ? 'page' : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;