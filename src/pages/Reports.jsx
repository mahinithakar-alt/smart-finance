import React, { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { BarChart3, Download } from 'lucide-react';
import CustomSelect from '../components/CustomSelect';
import toast from 'react-hot-toast';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const formatCurrency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const Reports = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setLoading(true);
    api.get('/dashboard')
      .then(res => setData(res.data))
      .catch(() => toast.error('Failed to load report data'))
      .finally(() => setLoading(false));
  }, [year]);

  if (loading) return <div className="spinner-container"><div className="spinner"></div></div>;

  const { stats, monthlyData, expenseByCategory } = data || {};

  const barData = {
    labels: monthlyData?.map(d => d.month) || [],
    datasets: [
      { label: 'Income', data: monthlyData?.map(d => d.income) || [], backgroundColor: 'rgba(0, 212, 170, 0.7)', borderColor: '#00D4AA', borderWidth: 1, borderRadius: 6 },
      { label: 'Expenses', data: monthlyData?.map(d => d.expense) || [], backgroundColor: 'rgba(255, 107, 157, 0.7)', borderColor: '#FF6B9D', borderWidth: 1, borderRadius: 6 }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#8B8DB0' } }, tooltip: { backgroundColor: '#111229', callbacks: { label: ctx => `₹${ctx.raw.toLocaleString('en-IN')}` } } },
    scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#8B8DB0' } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#8B8DB0', callback: v => `₹${(v / 1000).toFixed(0)}k` } } }
  };

  const catColors = ['#6C63FF', '#00D4AA', '#FF6B9D', '#FFB547', '#4FC3F7', '#69F0AE', '#FF5252', '#E040FB'];
  const donutData = {
    labels: expenseByCategory?.map(c => c._id) || [],
    datasets: [{ data: expenseByCategory?.map(c => c.total) || [], backgroundColor: catColors, borderWidth: 0 }]
  };

  const exportCSV = () => {
    const rows = [
      ['Month', 'Income', 'Expenses', 'Profit'],
      ...(monthlyData || []).map(d => [d.month, d.income, d.expense, d.income - d.expense])
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `financial-report-${year}.csv`;
    a.click();
    toast.success('Report exported!');
  };

  const profit = (stats?.totalIncome || 0) - (stats?.totalExpenses || 0);
  const profitMargin = stats?.totalIncome ? ((profit / stats.totalIncome) * 100).toFixed(1) : 0;

  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1>Financial Reports</h1>
          <p>Comprehensive financial analysis and insights</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <CustomSelect 
            value={year} 
            onChange={e => setYear(Number(e.target.value))}
            options={[2023, 2024, 2025, 2026]}
            style={{ width: '120px' }}
          />
          <button className="btn btn-secondary" onClick={exportCSV}><Download size={16} /> Export CSV</button>
        </div>
      </div>

      {/* P&L Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '28px' }}>
        <div className="card" style={{ background: 'rgba(0,212,170,0.06)', borderColor: 'rgba(0,212,170,0.2)' }}>
          <div style={{ fontSize: '12px', color: '#8B8DB0', marginBottom: '8px', textTransform: 'uppercase', fontWeight: '600' }}>Total Income</div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--teal)' }}>{formatCurrency(stats?.totalIncome)}</div>
        </div>
        <div className="card" style={{ background: 'rgba(255,107,157,0.06)', borderColor: 'rgba(255,107,157,0.2)' }}>
          <div style={{ fontSize: '12px', color: '#8B8DB0', marginBottom: '8px', textTransform: 'uppercase', fontWeight: '600' }}>Total Expenses</div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--rose)' }}>{formatCurrency(stats?.totalExpenses)}</div>
        </div>
        <div className="card" style={{ background: profit >= 0 ? 'rgba(108,99,255,0.06)' : 'rgba(255,82,82,0.06)', borderColor: profit >= 0 ? 'rgba(108,99,255,0.2)' : 'rgba(255,82,82,0.2)' }}>
          <div style={{ fontSize: '12px', color: '#8B8DB0', marginBottom: '8px', textTransform: 'uppercase', fontWeight: '600' }}>Net Profit / Loss</div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: profit >= 0 ? 'var(--purple-light)' : 'var(--red)' }}>{formatCurrency(profit)}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '12px', color: '#8B8DB0', marginBottom: '8px', textTransform: 'uppercase', fontWeight: '600' }}>Profit Margin</div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: profit >= 0 ? 'var(--teal)' : 'var(--red)' }}>{profitMargin}%</div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-title">📊 Monthly Income vs Expenses</div>
          <div style={{ height: '320px' }}><Bar data={barData} options={chartOptions} /></div>
        </div>

        <div className="chart-card">
          <div className="chart-title">💸 Expense Categories</div>
          {expenseByCategory?.length > 0 ? (
            <div style={{ height: '320px' }}>
              <Doughnut data={donutData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#8B8DB0', font: { size: 11 }, padding: 12 } } } }} />
            </div>
          ) : (
            <div className="empty-state"><p>No expense data</p></div>
          )}
        </div>
      </div>

      {/* Monthly Breakdown Table */}
      <div className="card">
        <div className="chart-title">📋 Monthly Profit & Loss Statement</div>
        <div className="table-container" style={{ border: 'none' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Month</th>
                <th style={{ textAlign: 'right' }}>Income</th>
                <th style={{ textAlign: 'right' }}>Expenses</th>
                <th style={{ textAlign: 'right' }}>Net P/L</th>
                <th style={{ textAlign: 'right' }}>Margin</th>
              </tr>
            </thead>
            <tbody>
              {monthlyData?.map((d, i) => {
                const pl = d.income - d.expense;
                const margin = d.income ? ((pl / d.income) * 100).toFixed(1) : 0;
                return (
                  <tr key={i}>
                    <td style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{d.month}</td>
                    <td style={{ textAlign: 'right', color: 'var(--teal)', fontWeight: '600' }}>{formatCurrency(d.income)}</td>
                    <td style={{ textAlign: 'right', color: 'var(--rose)', fontWeight: '600' }}>{formatCurrency(d.expense)}</td>
                    <td style={{ textAlign: 'right', fontWeight: '800', color: pl >= 0 ? 'var(--purple-light)' : 'var(--red)' }}>
                      {pl >= 0 ? '+' : ''}{formatCurrency(pl)}
                    </td>
                    <td style={{ textAlign: 'right', color: Number(margin) >= 0 ? 'var(--teal)' : 'var(--red)', fontWeight: '600' }}>{margin}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
