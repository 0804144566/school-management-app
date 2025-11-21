// App.tsx
import React, { useEffect, useRef } from 'react';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { UserRole } from './types';
import Header from './components/Header'; // Re-add Header import
import Sidebar from './components/Sidebar'; // Re-add Sidebar import
import GradeForm from './components/GradeForm';
import AttendanceForm from './components/AttendanceForm';
import StudentProgressReport from './components/StudentProgressReport';
import LoginPage from './components/LoginPage';
import StudentManagement from './components/StudentManagement';
import AdminDashboard from './components/AdminDashboard';
import TeacherChecklist from './components/TeacherChecklist';
import DeveloperTools from './components/DeveloperTools';
import GradeManager from './components/GradeManager';
import RegisterPage from './components/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';

import { useAppStore } from './src/store';
import { decodeJwt } from './src/utils/authUtils'; // Import decodeJwt

const App: React.FC = () => {
  console.log("App.tsx rendered");
  const {
    token,
    loggedInUserRole,
    handleLogin,
    handleLogout, // Ensure handleLogout is available
    loadAllData,
  } = useAppStore();
  console.log('App.tsx state:', { token, loggedInUserRole });
  const hasLoadedData = useRef(false);

  // Effect to fetch all data from backend when the user logs in.
  useEffect(() => {
    if (token && !hasLoadedData.current) {
      console.log('App.tsx: Token found, loading initial data.');
      loadAllData();
      hasLoadedData.current = true;
    }
    if (!token) {
      hasLoadedData.current = false;
    }
  }, [token, loadAllData]);

  const getDefaultPathForRole = (role: UserRole | null) => {
    console.log('getDefaultPathForRole called with role:', role);
    let path = '/login';
    switch (role) {
      case UserRole.TEACHER:
        path = '/manage-grades';
        break;
      case UserRole.PARENT:
        path = '/view-progress';
        break;
      case UserRole.ADMIN:
        path = '/admin-dashboard';
        break;
      case UserRole.DEVELOPER:
        path = '/developer-tools';
        break;
    }
    console.log('getDefaultPathForRole returning path:', path);
    return path;
  };

  return (
    <div className="flex flex-col min-h-screen">
      {token && loggedInUserRole && <Header loggedInUserRole={loggedInUserRole} onLogout={handleLogout} />}
      <div className="flex flex-1 flex-col sm:flex-row">
        {token && loggedInUserRole && (
          <Sidebar
            currentUserRole={loggedInUserRole}
          />
        )}
        <main className="flex-1 p-6 bg-gray-50 overflow-auto">
          <Routes>
            {/* Public Routes */}
            <Route
              path="/login"
              element={
                token && loggedInUserRole ? (
                  <Navigate to={getDefaultPathForRole(loggedInUserRole)} replace />
                ) : (
                  <LoginPage onLogin={handleLogin} />
                )
              }
            />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route
              path="/manage-grades"
              element={
                <ProtectedRoute>
                  <GradeManager
                    students={useAppStore.getState().students} // Pass students from store
                    assignments={useAppStore.getState().assignments} // Pass assignments from store
                    onAddOrUpdateAssignment={useAppStore.getState().handleAddOrUpdateAssignment} // Pass action from store
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-grade"
              element={<ProtectedRoute><GradeForm /></ProtectedRoute>}
            />
            <Route
              path="/add-attendance"
              element={
                <ProtectedRoute>
                  <AttendanceForm
                    students={useAppStore.getState().students}
                    onAddAttendance={useAppStore.getState().handleAddAttendance}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/view-progress"
              element={<ProtectedRoute><StudentProgressReport /></ProtectedRoute>}
            />
            <Route
              path="/manage-students"
              element={
                <ProtectedRoute>
                  <StudentManagement
                    students={useAppStore.getState().students}
                    onUpdateStudentProfilePicture={useAppStore.getState().handleUpdateStudentProfilePicture}
                    assignments={useAppStore.getState().assignments}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin-dashboard"
              element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>}
            />
            <Route
              path="/teacher-checklist"
              element={
                <ProtectedRoute>
                  <TeacherChecklist
                    teacherId={token ? decodeJwt(token).id : ''} // Get teacherId from decoded token
                    teacherActivities={useAppStore.getState().teacherActivities}
                    onUpdateActivities={useAppStore.getState().handleUpdateTeacherActivities}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/developer-tools"
              element={<ProtectedRoute><DeveloperTools /></ProtectedRoute>}
            />

            {/* Default Route Handling */}
            <Route
              path="/"
              element={
                token && loggedInUserRole
                  ? (
                    <>
                      {console.log('App.tsx: Navigating to default path for role:', loggedInUserRole)}
                      <Navigate to={getDefaultPathForRole(loggedInUserRole)} replace />
                    </>
                  )
                  : <Navigate to="/login" replace />
              }
            />

            {/* Fallback for any other route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;