import React, { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';
import Modal from '../components/Modal';
import CustomSelect from '../components/CustomSelect';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2, Wallet, AlertTriangle, TrendingDown } from 'lucide-react';

const CATEGORIES = ['Office', 'Utilities', 'Marketing', 'Travel', 'Salary', 'Rent', 'Equipment', 'Software', 'Food', 'Other'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const formatCurrency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

const Budget = () => {
  const [budgets, setBudgets] = useState([]);
  const [expenses, setExpenses] = useState({});
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [saving, setSaving] = useState(false);
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [form, setForm] = useState({
    category: 'Office', amount: '', month: now.getMonth() + 1, year: now.getFullYear(), notes: ''
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [budgetRes, spendingRes] = await Promise.all([
        api.get(`/budget?month=${selectedMonth}&year=${selectedYear}`),
        api.get(`/budget/spending?month=${selectedMonth}&year=${selectedYear}`)
      ]);
      setBudgets(budgetRes.data.budgets || []);
      setExpenses(spendingRes.data.spending || {});
    } catch {
      toast.error('Failed to load budget data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [selectedMonth, selectedYear]);

  const openAdd = () => {
    setEditItem(null);
    setForm({ category: 'Office', amount: '', month: selectedMonth, year: selectedYear, notes: '' });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({ category: item.category, amount: item.amount, month: item.month, year: item.year, notes: item.notes || '' });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.category || !form.amount) return toast.error('Category and amount required');
    setSaving(true);
    try {
      if (editItem) {
        await api.put(`/budget/${editItem.id}`, form);
        toast.success('Budget updated!');
      } else {
        await api.post('/budget', form);
        toast.success('Budget set!');
      }
      setModalOpen(false);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/budget/${deleteId}`);
      toast.success('Budget removed');
      setDeleteId(null);
      fetchData();
    } catch { toast.error('Delete failed'); }
  };

  const totalBudget = budgets.reduce((s, b) => s + Number(b.amount), 0);
  const totalSpent = Object.values(expenses).reduce((s, v) => s + v, 0);
  const overallPercent = totalBudget > 0 ? Math.min((totalSpent / totalBudget) * 100, 100) : 0;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Budget Management</h1>
        <p>Set spending limits and track budget vs actual spending</p>
      </div>

      {/* Month/Year Selector */}
      <div className="page-toolbar">
        <div className="filters-row">
          <CustomSelect 
            value={selectedMonth} 
            onChange={e => setSelectedMonth(Number(e.target.value))}
            options={MONTHS.map((m, i) => ({ value: i + 1, label: m }))}
            style={{ width: '160px' }}
          />
          <CustomSelect 
            value={selectedYear} 
            onChange={e => setSelectedYear(Number(e.target.value))}
            options={[2024, 2025, 2026, 2027]}
            style={{ width: '120px' }}
          />
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={16} /> Set Budget
        </button>
      </div>

      {/* Overall Summary */}
      <div className="budget-summary-card">
        <div className="budget-summary-info">
          <div className="budget-summary-icon"><Wallet size={24} /></div>
          <div>
            <div className="budget-summary-label">Overall Budget — {MONTHS[selectedMonth - 1]} {selectedYear}</div>
            <div className="budget-summary-amounts">
              <span className="budget-spent">{formatCurrency(totalSpent)}</span>
              <span className="budget-separator">of</span>
              <span className="budget-limit">{formatCurrency(totalBudget)}</span>
            </div>
          </div>
        </div>
        <div className="budget-progress-wrapper">
          <div className="budget-progress-bar">
            <div
              className={`budget-progress-fill ${overallPercent > 90 ? 'danger' : overallPercent > 70 ? 'warning' : 'safe'}`}
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <span className="budget-progress-label">{overallPercent.toFixed(0)}% used</span>
        </div>
      </div>

      {loading ? (
        <div className="spinner-container"><div className="spinner"></div></div>
      ) : budgets.length === 0 ? (
        <div className="empty-state card">
          <Wallet size={64} />
          <h3>No budgets set for this month</h3>
          <p>Set category-wise spending limits to track your budget</p>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Set Budget</button>
        </div>
      ) : (
        <div className="budget-grid">
          {budgets.map(b => {
            const spent = expenses[b.category] || 0;
            const percent = Number(b.amount) > 0 ? Math.min((spent / Number(b.amount)) * 100, 100) : 0;
            const isOver = spent > Number(b.amount);
            return (
              <div key={b.id} className={`budget-card ${isOver ? 'over-budget' : ''}`}>
                <div className="budget-card-header">
                  <div className="budget-card-category">{b.category}</div>
                  <div className="budget-card-actions">
                    <button className="icon-btn btn-sm" onClick={() => openEdit(b)}><Edit2 size={22} /></button>
                    <button className="icon-btn btn-sm" onClick={() => setDeleteId(b.id)} style={{ color: 'var(--rose)' }}><Trash2 size={22} /></button>
                  </div>
                </div>
                <div className="budget-card-amounts">
                  <span className={isOver ? 'text-danger' : 'text-success'}>{formatCurrency(spent)}</span>
                  <span className="budget-card-limit">/ {formatCurrency(b.amount)}</span>
                </div>
                <div className="budget-progress-bar small">
                  <div
                    className={`budget-progress-fill ${isOver ? 'danger' : percent > 70 ? 'warning' : 'safe'}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
                {isOver && (
                  <div className="budget-warning">
                    <AlertTriangle size={12} /> Over budget by {formatCurrency(spent - Number(b.amount))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? 'Edit Budget' : 'Set Budget'}
        footer={<><button className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : editItem ? 'Update' : 'Set Budget'}</button></>}>
        <form onSubmit={handleSave}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category *</label>
              <CustomSelect 
                value={form.category} 
                onChange={e => setForm({ ...form, category: e.target.value })}
                options={CATEGORIES}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Budget Amount (₹) *</label>
              <input className="form-control" type="number" min="0" step="100" placeholder="50000" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-control" rows={2} placeholder="Budget notes..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Remove Budget"
        footer={<><button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button><button className="btn btn-danger" onClick={handleDelete}>Remove</button></>}>
        <p style={{ color: 'var(--text-secondary)' }}>Are you sure you want to remove this budget limit?</p>
      </Modal>
    </div>
  );
};

export default Budget;
