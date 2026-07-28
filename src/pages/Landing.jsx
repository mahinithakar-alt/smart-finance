import React from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign, TrendingUp, TrendingDown, FileText,
  Users, BarChart3, Zap, ArrowRight, Shield,
  Wallet, CheckCircle, Star
} from 'lucide-react';

const features = [
  { icon: BarChart3, title: 'Smart Dashboard', desc: 'Real-time financial insights with beautiful charts and graphs', color: '#6C63FF' },
  { icon: TrendingUp, title: 'Income Tracking', desc: 'Record and categorize all your business income effortlessly', color: '#00D4AA' },
  { icon: TrendingDown, title: 'Expense Management', desc: 'Track expenses with GST calculation and receipt uploads', color: '#FF6B9D' },
  { icon: FileText, title: 'Professional Invoices', desc: 'Create GST invoices and download them as PDF instantly', color: '#FFB547' },
  { icon: Users, title: 'Customer Management', desc: 'Maintain complete customer database with business history', color: '#4FC3F7' },
  { icon: Wallet, title: 'Budget Planning', desc: 'Set monthly budgets by category and track spending limits', color: '#69F0AE' },
];

const Landing = () => {
  return (
    <div className="landing">
      {/* Floating orbs */}
      <div className="landing-orb landing-orb-1"></div>
      <div className="landing-orb landing-orb-2"></div>
      <div className="landing-orb landing-orb-3"></div>

      {/* Navigation */}
      <nav className="landing-nav">
        <div className="landing-logo">
          <div className="landing-logo-icon">
            <DollarSign size={20} color="white" />
          </div>
          SmartFinance
        </div>
        <div className="landing-nav-actions">
          <Link to="/login" className="btn btn-ghost">Sign In</Link>
          <Link to="/register" className="btn btn-primary">Get Started Free</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-badge animate-fade-in-down">
          <Zap size={14} />
          <span>Smart Finance Management for Small Businesses</span>
        </div>
        <h1 className="hero-heading animate-fade-in-up">
          Manage Your Finances<br />
          Like a <span className="gradient-text">Pro</span>
        </h1>
        <p className="hero-desc animate-fade-in-up-delay">
          Complete accounting solution — track income, manage expenses, create professional invoices,
          plan budgets, and gain real-time insights into your business finances.
        </p>
        <div className="hero-actions animate-fade-in-up-delay-2">
          <Link to="/register" className="btn btn-primary btn-lg btn-glow">
            Start Free Today <ArrowRight size={18} />
          </Link>
          <Link to="/login" className="btn btn-secondary btn-lg">
            Sign In
          </Link>
        </div>

        {/* Stats */}
        <div className="hero-stats animate-fade-in-up-delay-3">
          {[
            { value: '12+', label: 'Features' },
            { value: '100%', label: 'Secure' },
            { value: 'GST', label: 'Ready' },
            { value: 'Free', label: 'To Start' },
          ].map((stat, i) => (
            <div key={i} className="hero-stat">
              <div className="hero-stat-value">{stat.value}</div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="features-header">
          <span className="features-badge"><Star size={14} /> Features</span>
          <h2>Everything you need to manage finances</h2>
          <p>Powerful tools designed for Indian small businesses</p>
        </div>
        <div className="features-grid">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="feature-card" style={{ '--accent': f.color }}>
                <div className="feature-icon">
                  <Icon size={24} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose */}
      <section className="why-section">
        <h2>Why <span className="gradient-text">SmartFinance</span>?</h2>
        <div className="why-grid">
          {[
            { icon: Shield, title: 'Secure & Private', desc: 'JWT authentication with encrypted passwords. Your data stays yours.' },
            { icon: Zap, title: 'Lightning Fast', desc: 'Optimized MySQL queries with connection pooling for instant results.' },
            { icon: CheckCircle, title: 'GST Compliant', desc: 'Built-in GST calculations on invoices, expenses, and reports.' },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="why-card">
                <div className="why-icon"><Icon size={22} /></div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready to take control of your <span className="gradient-text">finances?</span></h2>
        <p>Join and start managing your business finances smarter today.</p>
        <Link to="/register" className="btn btn-primary btn-lg btn-glow">
          Create Free Account <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-footer-left">
          <DollarSign size={16} />
          SmartFinance — Built for Small Businesses
        </div>
        <div>© {new Date().getFullYear()} SmartFinance. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default Landing;
