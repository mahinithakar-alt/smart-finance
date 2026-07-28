import React, { useState } from 'react';
import { api, useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { UserCircle, Save, Lock, Building } from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    company: user?.company || '',
    phone: user?.phone || '',
    address: user?.address || '',
    gstin: user?.gstin || '',
  });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.put('/auth/profile', form);
      updateUser(res.data);
      toast.success('Profile updated! ✅');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) return toast.error('Passwords do not match');
    if (passwordForm.newPassword.length < 6) return toast.error('Password must be at least 6 characters');
    setSavingPass(true);
    try {
      await api.put('/auth/profile', { password: passwordForm.newPassword });
      toast.success('Password updated! 🔐');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSavingPass(false);
    }
  };

  const initial = user?.name?.[0]?.toUpperCase() || 'U';

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Profile Settings</h1>
        <p>Manage your account information and preferences</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', alignItems: 'start' }}>
        {/* Avatar Card */}
        <div className="card" style={{ textAlign: 'center', padding: '32px' }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: 'var(--gradient-purple)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: '32px', fontWeight: '800', color: 'white',
            margin: '0 auto 16px', boxShadow: 'var(--shadow-purple)'
          }}>{initial}</div>
          <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>{user?.name}</div>
          <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>{user?.email}</div>
          <span className="badge badge-purple">{user?.role || 'Admin'}</span>
          {user?.company && (
            <div style={{ marginTop: '16px', padding: '12px', background: 'var(--bg-input)', borderRadius: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <Building size={14} style={{ display: 'inline', marginRight: '6px' }} />
              {user.company}
            </div>
          )}
        </div>

        {/* Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Profile Info */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <UserCircle size={20} style={{ color: 'var(--purple-light)' }} />
              <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Personal Information</h3>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-control" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input className="form-control" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Company Name</label>
                  <input className="form-control" placeholder="Your Company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input className="form-control" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Address</label>
                  <input className="form-control" placeholder="Your business address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">GSTIN</label>
                  <input className="form-control" placeholder="22AAAAA0000A1Z5" value={form.gstin} onChange={e => setForm({ ...form, gstin: e.target.value })} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button id="save-profile-btn" type="submit" className="btn btn-primary" disabled={saving}>
                  <Save size={16} />
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>

          {/* Password Change */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <Lock size={20} style={{ color: 'var(--rose)' }} />
              <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Change Password</h3>
            </div>
            <form onSubmit={handlePasswordSave}>
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input className="form-control" type="password" placeholder="Minimum 6 characters" value={passwordForm.newPassword} onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm New Password</label>
                <input className="form-control" type="password" placeholder="Repeat new password" value={passwordForm.confirmPassword} onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} required />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button id="save-password-btn" type="submit" className="btn btn-danger" disabled={savingPass}>
                  <Lock size={16} />
                  {savingPass ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
