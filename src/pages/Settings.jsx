import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Settings as SettingsIcon, Globe, Calendar, Bell, Database, Palette, Save, RotateCcw } from 'lucide-react';
import CustomSelect from '../components/CustomSelect';

const CURRENCIES = ['₹ INR (Indian Rupee)', '$ USD (US Dollar)', '€ EUR (Euro)', '£ GBP (British Pound)'];
const DATE_FORMATS = ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'];

const Settings = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    currency: localStorage.getItem('sf_currency') || '₹ INR (Indian Rupee)',
    dateFormat: localStorage.getItem('sf_dateFormat') || 'DD/MM/YYYY',
    notifications: localStorage.getItem('sf_notifications') !== 'false',
    emailAlerts: localStorage.getItem('sf_emailAlerts') !== 'false',
    compactView: localStorage.getItem('sf_compactView') === 'true',
    fiscalYearStart: localStorage.getItem('sf_fiscalYear') || 'April',
  });

  const handleSave = () => {
    Object.entries(settings).forEach(([key, value]) => {
      localStorage.setItem(`sf_${key}`, String(value));
    });
    toast.success('Settings saved! ✅');
  };

  const handleReset = () => {
    const defaults = {
      currency: '₹ INR (Indian Rupee)',
      dateFormat: 'DD/MM/YYYY',
      notifications: true,
      emailAlerts: true,
      compactView: false,
      fiscalYearStart: 'April',
    };
    setSettings(defaults);
    Object.entries(defaults).forEach(([key, value]) => {
      localStorage.setItem(`sf_${key}`, String(value));
    });
    toast.success('Settings reset to defaults');
  };

  const SettingSection = ({ icon: Icon, title, children, iconColor }) => (
    <div className="card settings-section">
      <div className="settings-section-header">
        <Icon size={20} style={{ color: iconColor || 'var(--purple-light)' }} />
        <h3>{title}</h3>
      </div>
      <div className="settings-section-body">{children}</div>
    </div>
  );

  const Toggle = ({ label, description, checked, onChange }) => (
    <div className="settings-toggle-row">
      <div>
        <div className="settings-toggle-label">{label}</div>
        {description && <div className="settings-toggle-desc">{description}</div>}
      </div>
      <label className="toggle-switch">
        <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
        <span className="toggle-slider"></span>
      </label>
    </div>
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Customize your SmartFinance experience</p>
      </div>

      <div className="settings-grid">
        <SettingSection icon={Globe} title="Regional Settings" iconColor="var(--teal)">
          <div className="form-group">
            <label className="form-label">Currency</label>
            <CustomSelect 
              value={settings.currency} 
              onChange={e => setSettings({ ...settings, currency: e.target.value })}
              options={CURRENCIES}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Date Format</label>
            <CustomSelect 
              value={settings.dateFormat} 
              onChange={e => setSettings({ ...settings, dateFormat: e.target.value })}
              options={DATE_FORMATS}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Fiscal Year Starts</label>
            <CustomSelect 
              value={settings.fiscalYearStart} 
              onChange={e => setSettings({ ...settings, fiscalYearStart: e.target.value })}
              options={['January', 'April', 'July', 'October']}
            />
          </div>
        </SettingSection>

        <SettingSection icon={Bell} title="Notifications" iconColor="var(--amber)">
          <Toggle
            label="Push Notifications"
            description="Receive notifications for important events"
            checked={settings.notifications}
            onChange={v => setSettings({ ...settings, notifications: v })}
          />
          <Toggle
            label="Email Alerts"
            description="Get email alerts for overdue invoices"
            checked={settings.emailAlerts}
            onChange={v => setSettings({ ...settings, emailAlerts: v })}
          />
        </SettingSection>

        <SettingSection icon={Palette} title="Display" iconColor="var(--rose)">
          <Toggle
            label="Compact View"
            description="Show more data with smaller spacing"
            checked={settings.compactView}
            onChange={v => setSettings({ ...settings, compactView: v })}
          />
        </SettingSection>

        <SettingSection icon={Database} title="Data Management" iconColor="var(--blue)">
          <div className="settings-info-box">
            <div className="settings-info-label">Account</div>
            <div className="settings-info-value">{user?.email}</div>
          </div>
          <div className="settings-info-box">
            <div className="settings-info-label">Role</div>
            <div className="settings-info-value">{user?.role || 'Admin'}</div>
          </div>
          <div className="settings-info-box">
            <div className="settings-info-label">Database</div>
            <div className="settings-info-value">MySQL (smartfinance)</div>
          </div>
        </SettingSection>
      </div>

      <div className="settings-actions">
        <button className="btn btn-secondary" onClick={handleReset}>
          <RotateCcw size={16} /> Reset to Defaults
        </button>
        <button className="btn btn-primary" onClick={handleSave}>
          <Save size={16} /> Save Settings
        </button>
      </div>
    </div>
  );
};

export default Settings;
