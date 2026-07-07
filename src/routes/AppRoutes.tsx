import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Jobs from '../pages/Jobs';
import JobDetails from '../pages/JobDetails';
import SavedJobs from '../pages/SavedJobs';
import Applications from '../pages/Applications';
import Profile from '../pages/Profile';
import EmployerDashboard from '../pages/EmployerDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import Settings from '../pages/Settings';
import NotFound from '../pages/NotFound';
import AICareerAssistantPage from '../pages/AICareerAssistantPage';
import { useAuthStore } from '../store/authStore';

// Protective Wrapper for Seeker Role
function SeekerRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuthStore();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role !== 'seeker') return <Navigate to="/" replace />;
  return <>{children}</>;
}

// Protective Wrapper for Employer Role
function EmployerRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuthStore();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role !== 'employer') return <Navigate to="/" replace />;
  return <>{children}</>;
}

// Protective Wrapper for Admin Role
function AdminRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuthStore();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role !== 'admin') return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Auth Pages (Standalone) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Pages with Main Layout Frame */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/settings" element={<Settings />} />

        {/* Seeker Protective Routes */}
        <Route path="/dashboard" element={
          <SeekerRoute>
            <Dashboard />
          </SeekerRoute>
        } />
        <Route path="/saved" element={
          <SeekerRoute>
            <SavedJobs />
          </SeekerRoute>
        } />
        <Route path="/applications" element={
          <SeekerRoute>
            <Applications />
          </SeekerRoute>
        } />
        <Route path="/profile" element={
          <SeekerRoute>
            <Profile />
          </SeekerRoute>
        } />
        <Route path="/ai-assistant" element={
          <SeekerRoute>
            <AICareerAssistantPage />
          </SeekerRoute>
        } />

        {/* Employer Protective Routes */}
        <Route path="/employer/dashboard" element={
          <EmployerRoute>
            <EmployerDashboard />
          </EmployerRoute>
        } />

        {/* Admin Protective Routes */}
        <Route path="/admin/dashboard" element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        } />

        {/* 404 Catch */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
