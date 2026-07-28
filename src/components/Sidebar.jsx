import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Users, TrendingUp, TrendingDown,
  FileText, BarChart3, UserCircle, LogOut, DollarSign,
  Briefcase, Wallet, Settings, ChevronLeft, ChevronRight, X
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { section: 'Management' },
  { to: '/customers', icon: Users, label: 'Customers' },
  { to: '/income', icon: TrendingUp, label: 'Income' },
  { to: '/expenses', icon: TrendingDown, label: 'Expenses' },
  { to: '/invoices', icon: FileText, label: 'Invoices' },
  { to: '/salary', icon: Briefcase, label: 'Salary' },
  { section: 'Analytics' },
  { to: '/reports', icon: BarChart3, label: 'Reports' },
  { to: '/budget', icon: Wallet, label: 'Budget' },
  { section: 'Account' },
  { to: '/profile', icon: UserCircle, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initial = user?.name?.[0]?.toUpperCase() || 'U';

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <DollarSign size={20} color="white" />
          </div>
          <div className="sidebar-logo-text">
            <h2>SmartFinance</h2>
            <span>Finance Manager</span>
          </div>

          {/* Mobile close button */}
          <button className="sidebar-close-btn" onClick={onClose} aria-label="Close sidebar">
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navItems.map((item, idx) => {
            if (item.section) {

              return <div key={idx} className="sidebar-section-label">{item.section}</div>;
            }
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>



        {/* Footer - User info */}
        <div className="sidebar-footer">
          <div className="user-info" onClick={() => { navigate('/profile'); onClose(); }}>
            <div className="user-avatar">{initial}</div>
            <div className="user-details">
              <div className="user-name">{user?.name || 'User'}</div>
              <div className="user-role">{user?.role || 'Admin'}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="sidebar-logout-btn"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
