import React from 'react';
import { Sun, Moon, Menu, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ title, subtitle, onMenuClick, theme, onThemeToggle }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="navbar-left-group">
        <button className="navbar-menu-btn" onClick={onMenuClick} aria-label="Toggle menu">
          <Menu size={20} />
        </button>
        <div className="navbar-left">
          <div className="navbar-title">{title}</div>
          {subtitle && <div className="navbar-subtitle">{subtitle}</div>}
        </div>
      </div>

      <div className="navbar-right">
        <button className="icon-btn" onClick={onThemeToggle} title="Toggle theme" aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="navbar-user" onClick={() => navigate('/profile')} role="button" tabIndex={0}>
          <div className="navbar-user-avatar">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <span className="navbar-user-name">{user?.name?.split(' ')[0] || 'User'}</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
