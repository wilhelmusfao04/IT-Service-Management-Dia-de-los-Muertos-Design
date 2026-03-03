import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';

// Layout components
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';

// Auth components
import LoginPage from './components/auth/LoginPage';

// Dashboard components
import DashboardHome from './components/dashboard/DashboardHome';
import IncidentList from './components/incidents/IncidentList';
import IncidentDetail from './components/incidents/IncidentDetail';
import ProblemList from './components/problems/ProblemList';

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Main layout with sidebar
const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64">
        <Navbar />
        <main className="flex-1 p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
      
      {/* Protected routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <DashboardHome />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/incidents"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <IncidentList />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/incidents/:id"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <IncidentDetail />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/problems"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <ProblemList />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      
      {/* 404 redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
