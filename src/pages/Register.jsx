import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { DollarSign, Eye, EyeOff, User, Mail, Lock, Building, Phone, FileText, CheckCircle } from 'lucide-react';
import CustomSelect from '../components/CustomSelect';
const BUSINESS_TYPES = ['Sole Proprietorship', 'Partnership', 'Private Limited', 'LLP', 'Freelancer', 'Other'];

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    company: '', phone: '', gstin: '', businessType: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const passwordStrength = useMemo(() => {
    const p = form.password;
    if (!p) return { score: 0, label: '', color: '' };
    let score = 0;
    if (p.length >= 6) score++;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    const levels = [
      { label: 'Very Weak', color: '#FF5252' },
      { label: 'Weak', color: '#FF6B9D' },
      { label: 'Fair', color: '#FFB547' },
      { label: 'Good', color: '#4FC3F7' },
      { label: 'Strong', color: '#00D4AA' },
    ];
    return { score, ...(levels[Math.min(score, 5) - 1] || { label: '', color: '' }) };
  }, [form.password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('Please fill required fields');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match');
    if (!agreed) return toast.error('Please agree to the terms');
    setLoading(true);
    try {
      const { confirmPassword, ...data } = form;
      await register(data);
      toast.success('Account created successfully! 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-1"></div>
      <div className="auth-orb auth-orb-2"></div>

      <div className="auth-card auth-card-wide">
        <div className="auth-logo">
          <div className="auth-logo-icon">
            <DollarSign size={22} color="white" />
          </div>
          <span className="auth-logo-text">SmartFinance</span>
        </div>

        <h1 className="auth-title">Create account ✨</h1>
        <p className="auth-subtitle">Start managing your finances smarter</p>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <div className="input-icon-wrapper">
                <User size={16} className="input-icon" />
                <input
                  id="register-name"
                  type="text"
                  className="form-control form-control-icon"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <div className="input-icon-wrapper">
                <Mail size={16} className="input-icon" />
                <input
                  id="register-email"
                  type="email"
                  className="form-control form-control-icon"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Company Name</label>
              <div className="input-icon-wrapper">
                <Building size={16} className="input-icon" />
                <input
                  id="register-company"
                  type="text"
                  className="form-control form-control-icon"
                  placeholder="Your Company (optional)"
                  value={form.company}
                  onChange={e => setForm({ ...form, company: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div className="input-icon-wrapper">
                <Phone size={16} className="input-icon" />
                <input
                  id="register-phone"
                  type="tel"
                  className="form-control form-control-icon"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">GSTIN</label>
              <div className="input-icon-wrapper">
                <FileText size={16} className="input-icon" />
                <input
                  id="register-gstin"
                  type="text"
                  className="form-control form-control-icon"
                  placeholder="22AAAAA0000A1Z5 (optional)"
                  value={form.gstin}
                  onChange={e => setForm({ ...form, gstin: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Business Type</label>
              <CustomSelect
                value={form.businessType}
                onChange={e => setForm({ ...form, businessType: e.target.value })}
                options={[
                  { value: '', label: 'Select type (optional)' },
                  ...BUSINESS_TYPES.map(t => ({ value: t, label: t }))
                ]}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Password *</label>
              <div className="input-icon-wrapper">
                <Lock size={16} className="input-icon" />
                <input
                  id="register-password"
                  type={showPass ? 'text' : 'password'}
                  className="form-control form-control-icon"
                  placeholder="Minimum 6 characters"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="input-toggle-btn"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {/* Password Strength */}
              {form.password && (
                <div className="password-strength">
                  <div className="strength-bars">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div
                        key={i}
                        className="strength-bar"
                        style={{
                          background: i <= passwordStrength.score ? passwordStrength.color : 'var(--border)',
                        }}
                      />
                    ))}
                  </div>
                  <span style={{ color: passwordStrength.color, fontSize: '11px', fontWeight: '600' }}>
                    {passwordStrength.label}
                  </span>
                </div>
              )}
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password *</label>
              <div className="input-icon-wrapper">
                <Lock size={16} className="input-icon" />
                <input
                  id="register-confirm-password"
                  type={showPass ? 'text' : 'password'}
                  className="form-control form-control-icon"
                  placeholder="Repeat password"
                  value={form.confirmPassword}
                  onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                  required
                />
                {form.confirmPassword && form.password === form.confirmPassword && (
                  <CheckCircle size={16} className="input-check-icon" />
                )}
              </div>
            </div>
          </div>

          {/* Terms Agreement */}
          <label className="terms-checkbox" style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', marginBottom: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <input
              type="checkbox"
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--purple)', cursor: 'pointer', flexShrink: 0 }}
            />
            <span>I agree to the <strong style={{ color: 'var(--purple-light)' }}>Terms of Service</strong> and <strong style={{ color: 'var(--purple-light)' }}>Privacy Policy</strong></span>
          </label>

          <button
            id="register-submit"
            type="submit"
            className="btn btn-primary w-full btn-auth"
            disabled={loading || !agreed}
          >
            {loading ? (
              <><div className="btn-spinner"></div> Creating account...</>
            ) : (
              'Create Account →'
            )}
          </button>
        </form>

        <div className="auth-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
