import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Auth pages
import StudentLogin from './pages/auth/StudentLogin';
import StudentSignup from './pages/auth/StudentSignup';
import ManagerLogin from './pages/auth/ManagerLogin';

// Student pages
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import StudentServices from './pages/student/Services';
import SelectFloor from './pages/student/SelectFloor';
import RoomView from './pages/student/RoomView';
import ApplicationForm from './pages/student/ApplicationForm';
import CanteenMembership from './pages/student/CanteenMembership';
import GymMembership from './pages/student/GymMembership';

// Manager pages
import ManagerDashboard from './pages/manager/Dashboard';
import ManagerApplications from './pages/manager/Applications';
import AllocatedRooms from './pages/manager/AllocatedRooms';
import EmptyRooms from './pages/manager/EmptyRooms';
import ManagerCanteen from './pages/manager/CanteenMemberships';
import ManagerGym from './pages/manager/GymMemberships';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminManagers from './pages/admin/Managers';
import CreateManager from './pages/admin/CreateManager';
import CreateHostel from './pages/admin/CreateHostel';
import AdminStudents from './pages/admin/Students';
import AdminMemberships from './pages/admin/Memberships';

function AppLayout({ children }) {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!user) {
    return (
      <main className="min-h-screen bg-slate-50">
        {children}
      </main>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar isOpen={sidebarOpen} />

      {/* Main area — shifts based on sidebar width */}
      <div
        className={`flex flex-col flex-1 min-w-0 transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'ml-56' : 'ml-16'
        }`}
      >
        {/* Top Header */}
        <Header
          sidebarOpen={sidebarOpen}
          onSidebarToggle={() => setSidebarOpen((o) => !o)}
        />

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

function AppRoutes() {
  const { user, role } = useAuth();

  return (
    <AppLayout>
      <Routes>
        {/* Public / Auth */}
        <Route
          path="/"
          element={
            !user ? <StudentLogin /> :
            role === 'student' ? <Navigate to="/home" /> :
            role === 'manager' ? <Navigate to="/manager/home" /> :
            <Navigate to="/admin/home" />
          }
        />
        <Route path="/signup" element={!user ? <StudentSignup /> : <Navigate to="/home" />} />
        <Route
          path="/manager-login"
          element={!user ? <ManagerLogin /> : <Navigate to={role === 'admin' ? '/admin/home' : '/manager/home'} />}
        />

        {/* Student */}
        <Route path="/home"         element={<PrivateRoute roles={['student']}><StudentDashboard /></PrivateRoute>} />
        <Route path="/profile"      element={<PrivateRoute roles={['student']}><StudentProfile /></PrivateRoute>} />
        <Route path="/apply"        element={<PrivateRoute roles={['student']}><ApplicationForm /></PrivateRoute>} />
        <Route path="/services"     element={<PrivateRoute roles={['student']}><StudentServices /></PrivateRoute>} />
        <Route path="/select-floor" element={<PrivateRoute roles={['student']}><SelectFloor /></PrivateRoute>} />
        <Route path="/room"         element={<PrivateRoute roles={['student']}><RoomView /></PrivateRoute>} />
        <Route path="/canteen"      element={<PrivateRoute roles={['student']}><CanteenMembership /></PrivateRoute>} />
        <Route path="/gym"          element={<PrivateRoute roles={['student']}><GymMembership /></PrivateRoute>} />

        {/* Manager */}
        <Route path="/manager/home"         element={<PrivateRoute roles={['manager']}><ManagerDashboard /></PrivateRoute>} />
        <Route path="/manager/applications" element={<PrivateRoute roles={['manager']}><ManagerApplications /></PrivateRoute>} />
        <Route path="/manager/allocated"    element={<PrivateRoute roles={['manager']}><AllocatedRooms /></PrivateRoute>} />
        <Route path="/manager/empty"        element={<PrivateRoute roles={['manager']}><EmptyRooms /></PrivateRoute>} />
        <Route path="/manager/canteen"      element={<PrivateRoute roles={['manager']}><ManagerCanteen /></PrivateRoute>} />
        <Route path="/manager/gym"          element={<PrivateRoute roles={['manager']}><ManagerGym /></PrivateRoute>} />

        {/* Admin */}
        <Route path="/admin/home"             element={<PrivateRoute roles={['admin']}><AdminDashboard /></PrivateRoute>} />
        <Route path="/admin/managers"         element={<PrivateRoute roles={['admin']}><AdminManagers /></PrivateRoute>} />
        <Route path="/admin/managers/create"  element={<PrivateRoute roles={['admin']}><CreateManager /></PrivateRoute>} />
        <Route path="/admin/hostels/create"   element={<PrivateRoute roles={['admin']}><CreateHostel /></PrivateRoute>} />
        <Route path="/admin/students"         element={<PrivateRoute roles={['admin']}><AdminStudents /></PrivateRoute>} />
        <Route path="/admin/memberships"      element={<PrivateRoute roles={['admin']}><AdminMemberships /></PrivateRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
