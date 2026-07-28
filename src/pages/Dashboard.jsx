import React, { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, ArcElement, Filler
} from 'chart.js';
import { TrendingUp, TrendingDown, DollarSign, Users, FileText, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler);

const formatCurrency = (n) => `₹${Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 0 })}`;

const StatCard = ({ label, value, icon: Icon, type, subtitle }) => (
  <div className={`stat-card ${type}`}>
    <div className={`stat-icon ${type}`}>
      <Icon size={22} />
    </div>
    <div className="stat-info">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {subtitle && <div className="stat-subtitle">{subtitle}</div>}
    </div>
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard')
      .then(res => setData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="spinner-container">
      <div className="spinner"></div>
    </div>
  );

  const { stats, monthlyData, expenseByCategory, recentTransactions } = data || {};

  const lineChartData = {
    labels: monthlyData?.map(d => d.month) || [],
    datasets: [
      {
        label: 'Income',
        data: monthlyData?.map(d => d.income) || [],
        borderColor: '#00D4AA',
        backgroundColor: 'rgba(0, 212, 170, 0.08)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#00D4AA',
        pointBorderColor: '#00D4AA',
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 2.5,
      },
      {
        label: 'Expenses',
        data: monthlyData?.map(d => d.expense) || [],
        borderColor: '#FF6B9D',
        backgroundColor: 'rgba(255, 107, 157, 0.08)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#FF6B9D',
        pointBorderColor: '#FF6B9D',
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 2.5,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { labels: { color: '#8B8DB0', font: { size: 12, family: 'Inter' }, usePointStyle: true, pointStyle: 'circle' } },
      tooltip: {
        backgroundColor: 'var(--bg-secondary)',
        titleColor: 'var(--text-primary)',
        bodyColor: 'var(--text-secondary)',
        borderColor: 'var(--border)',
        borderWidth: 1,
        cornerRadius: 12,
        padding: 12,
        callbacks: { label: ctx => ` ${ctx.dataset.label}: ₹${ctx.raw.toLocaleString('en-IN')}` }
      }
    },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false }, ticks: { color: '#8B8DB0', font: { family: 'Inter' } } },
      y: { grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false }, ticks: { color: '#8B8DB0', callback: v => `₹${(v / 1000).toFixed(0)}k`, font: { family: 'Inter' } } }
    }
  };

  const catColors = ['#6C63FF', '#00D4AA', '#FF6B9D', '#FFB547', '#4FC3F7', '#69F0AE', '#FF5252', '#E040FB', '#7C4DFF', '#FF9100'];
  const donutData = {
    labels: expenseByCategory?.map(c => c._id) || [],
    datasets: [{
      data: expenseByCategory?.map(c => c.total) || [],
      backgroundColor: catColors,
      borderWidth: 0,
      hoverOffset: 8,
    }]
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '72%',
    plugins: {
      legend: { position: 'bottom', labels: { color: '#8B8DB0', font: { size: 11, family: 'Inter' }, padding: 16, boxWidth: 12, usePointStyle: true, pointStyle: 'circle' } },
      tooltip: {
        backgroundColor: 'var(--bg-secondary)',
        titleColor: 'var(--text-primary)',
        bodyColor: 'var(--text-secondary)',
        borderColor: 'var(--border)',
        borderWidth: 1,
        cornerRadius: 12,
        callbacks: { label: ctx => ` ${ctx.label}: ₹${ctx.raw.toLocaleString('en-IN')}` }
      }
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's your financial summary.</p>
      </div>

      {/* Stat Cards */}
      <div className="stat-cards">
        <StatCard label="Total Income" value={formatCurrency(stats?.totalIncome)} icon={TrendingUp} type="income" subtitle="All time" />
        <StatCard label="Total Expenses" value={formatCurrency(stats?.totalExpenses)} icon={TrendingDown} type="expense" subtitle="All time" />
        <StatCard label="Net Profit" value={formatCurrency(stats?.netProfit)} icon={DollarSign} type="profit" subtitle={`${stats?.totalIncome ? ((stats.netProfit / stats.totalIncome) * 100).toFixed(1) : 0}% margin`} />
        <StatCard label="Total Customers" value={stats?.totalCustomers || 0} icon={Users} type="customers" />
        <StatCard label="Pending Invoices" value={stats?.pendingInvoices || 0} icon={FileText} type="invoices" subtitle={stats?.pendingAmount ? formatCurrency(stats.pendingAmount) : ''} />
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-title">
            <span><Activity size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />Income vs Expenses (Last 6 Months)</span>
          </div>
          <div style={{ height: '300px' }}>
            <Line data={lineChartData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-title">
            <span><DollarSign size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />Expense Breakdown</span>
          </div>
          {expenseByCategory?.length > 0 ? (
            <div style={{ height: '300px' }}>
              <Doughnut data={donutData} options={donutOptions} />
            </div>
          ) : (
            <div className="empty-state" style={{ padding: '32px' }}>
              <p>No expense data yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Month Summary Cards */}
      <div className="month-summary-grid">
        <div className="month-card month-card-income">
          <div className="month-card-label">This Month Income</div>
          <div className="month-card-value income">{formatCurrency(stats?.monthIncome)}</div>
        </div>
        <div className="month-card month-card-expense">
          <div className="month-card-label">This Month Expenses</div>
          <div className="month-card-value expense">{formatCurrency(stats?.monthExpenses)}</div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div className="chart-title">
          <span><Activity size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />Recent Transactions</span>
        </div>
        {recentTransactions?.length > 0 ? (
          <div className="table-container" style={{ border: 'none' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((txn, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{txn.title}</td>
                    <td>
                      <span className={`badge ${txn.type === 'income' ? 'badge-success' : 'badge-danger'}`}>
                        {txn.type === 'income' ? 'Income' : 'Expense'}
                      </span>
                    </td>
                    <td>{txn.category || '—'}</td>
                    <td>{new Date(txn.date).toLocaleDateString('en-IN')}</td>
                    <td style={{ textAlign: 'right', fontWeight: '700' }}
                      className={txn.type === 'income' ? 'text-success' : 'text-danger'}>
                      {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state" style={{ padding: '40px' }}>
            <DollarSign size={48} />
            <h3>No transactions yet</h3>
            <p>Start by adding income or expense entries</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
