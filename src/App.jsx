import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Income from './pages/Income';
import Expenses from './pages/Expenses';
import Invoices from './pages/Invoices';
import Salary from './pages/Salary';
import Reports from './pages/Reports';
import Budget from './pages/Budget';
import Settings from './pages/Settings';
import Profile from './pages/Profile';

const pageTitles = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Financial Overview' },
  '/customers': { title: 'Customers', subtitle: 'Manage your clients' },
  '/income': { title: 'Income', subtitle: 'Track your earnings' },
  '/expenses': { title: 'Expenses', subtitle: 'Monitor your spending' },
  '/invoices': { title: 'Invoices', subtitle: 'Billing & Payments' },
  '/salary': { title: 'Salary', subtitle: 'Employee Payments' },
  '/reports': { title: 'Reports', subtitle: 'Financial Analytics' },
  '/budget': { title: 'Budget', subtitle: 'Spending Limits & Goals' },
  '/settings': { title: 'Settings', subtitle: 'App Preferences' },
  '/profile': { title: 'Profile', subtitle: 'Account Settings' },
};

const ProtectedLayout = () => {
  const { user, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('sf_theme') || 'dark');
  const location = useLocation();
  const pageInfo = pageTitles[location.pathname] || { title: 'SmartFinance', subtitle: '' };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sf_theme', theme);
  }, [theme]);

  // Close mobile sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  if (loading) return (
    <div className="loading-screen">
      <div className="loading-logo">
        <div className="loading-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
        <span>SmartFinance</span>
      </div>
      <div className="spinner"></div>
    </div>
  );

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <Navbar
        title={pageInfo.title}
        subtitle={pageInfo.subtitle}
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        theme={theme}
        onThemeToggle={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
      />
      <main className="main-content">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/income" element={<Income />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/salary" element={<Salary />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
};

const PublicRoute = ({ element }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace />;
  return element;
};

function App() {
  useEffect(() => {
    const theme = localStorage.getItem('sf_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  return (
    <AuthProvider>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '500',
              boxShadow: 'var(--shadow-lg)',
            },
            success: { iconTheme: { primary: '#00D4AA', secondary: '#0A0B1E' } },
            error: { iconTheme: { primary: '#FF5252', secondary: '#0A0B1E' } },
          }}
        />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<PublicRoute element={<Login />} />} />
          <Route path="/register" element={<PublicRoute element={<Register />} />} />
          <Route path="/*" element={<ProtectedLayout />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
