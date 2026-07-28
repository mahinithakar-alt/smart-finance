import React, { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';
import Modal from '../components/Modal';
import CustomSelect from '../components/CustomSelect';
import toast from 'react-hot-toast';
import { Plus, Search, Edit2, Trash2, TrendingDown } from 'lucide-react';

const CATEGORIES = ['Office', 'Utilities', 'Marketing', 'Travel', 'Salary', 'Rent', 'Equipment', 'Software', 'Food', 'Other'];
const PAYMENT_METHODS = ['Cash', 'Bank Transfer', 'UPI', 'Cheque', 'Card', 'Other'];
const GST_RATES = [0, 5, 12, 18, 28];

const formatCurrency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', amount: '', category: 'Other', date: new Date().toISOString().split('T')[0],
    paymentMethod: 'Cash', gst: 0, notes: '', vendor: ''
  });

  const gstAmount = (Number(form.amount) * Number(form.gst)) / 100;
  const totalAmt = Number(form.amount) + gstAmount;

  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/expenses?search=${search}&category=${category}&page=${page}&limit=10`);
      setExpenses(res.data.expenses);
      setTotal(res.data.total);
      setPages(res.data.pages);
      setTotalAmount(res.data.totalAmount);
    } catch { toast.error('Failed to load expenses'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchExpenses(); }, [search, category, page]);

  const openAdd = () => {
    setEditItem(null);
    setForm({ title: '', amount: '', category: 'Other', date: new Date().toISOString().split('T')[0], paymentMethod: 'Cash', gst: 0, notes: '', vendor: '' });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({ title: item.title, amount: item.amount, category: item.category, date: item.date.split('T')[0], paymentMethod: item.paymentMethod, gst: item.gst, notes: item.notes, vendor: item.vendor });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return toast.error('Title and amount required');
    setSaving(true);
    try {
      if (editItem) { await api.put(`/expenses/${editItem.id || editItem._id}`, form); toast.success('Expense updated!'); }
      else { await api.post('/expenses', form); toast.success('Expense added!'); }
      setModalOpen(false);
      fetchExpenses();
    } catch (err) { toast.error(err.response?.data?.message || 'Error saving'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/expenses/${deleteId}`);
      toast.success('Expense deleted');
      setDeleteId(null);
      fetchExpenses();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Expense Management</h1>
        <p>Total Spent: <strong style={{ color: 'var(--rose)' }}>{formatCurrency(totalAmount)}</strong></p>
      </div>

      <div className="card mb-6" style={{ background: 'rgba(255,107,157,0.06)', borderColor: 'rgba(255,107,157,0.2)', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'rgba(255,107,157,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--rose)' }}>
          <TrendingDown size={24} />
        </div>
        <div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Total Expenses (incl. GST)</div>
          <div style={{ fontSize: '32px', fontWeight: '800', color: 'var(--rose)' }}>{formatCurrency(totalAmount)}</div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{total} transactions</div>
        </div>
      </div>

      <div className="page-toolbar">
        <div className="search-input-wrapper">
          <Search size={16} />
          <input className="search-input" placeholder="Search expenses..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <div className="filters-row">
          <CustomSelect 
            value={category} 
            onChange={e => { setCategory(e.target.value); setPage(1); }}
            options={[{ value: '', label: 'All Categories' }, ...CATEGORIES]}
            style={{ width: '200px' }}
          />
          <button id="add-expense-btn" className="btn btn-primary" onClick={openAdd}>
            <Plus size={16} /> Add Expense
          </button>
        </div>
      </div>

      {loading ? (
        <div className="spinner-container"><div className="spinner"></div></div>
      ) : expenses.length === 0 ? (
        <div className="empty-state card">
          <TrendingDown size={64} />
          <h3>No expense records yet</h3>
          <p>Start tracking your business expenses</p>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Add Expense</button>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Vendor</th>
                <th>Date</th>
                <th>GST%</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th style={{ textAlign: 'right' }}>Total (incl. GST)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map(item => (
                <tr key={item.id || item._id}>
                  <td style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{item.title}</td>
                  <td><span className="badge badge-warning">{item.category}</span></td>
                  <td>{item.vendor || '—'}</td>
                  <td>{new Date(item.date).toLocaleDateString('en-IN')}</td>
                  <td>{item.gst ? `${item.gst}%` : '—'}</td>
                  <td style={{ textAlign: 'right' }}>{formatCurrency(item.amount)}</td>
                  <td style={{ textAlign: 'right', fontWeight: '800', color: 'var(--rose)', fontSize: '15px' }}>
                    -{formatCurrency(item.totalAmount)}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="icon-btn btn-sm" onClick={() => openEdit(item)}><Edit2 size={22} /></button>
                      <button className="icon-btn btn-sm" onClick={() => setDeleteId(item.id || item._id)} style={{ color: 'var(--rose)' }}><Trash2 size={22} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? 'Edit Expense' : 'Add Expense'}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button className="btn btn-danger" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : editItem ? 'Update' : 'Add Expense'}
            </button>
          </>
        }
      >
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input className="form-control" placeholder="e.g. Office Rent" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Amount (₹) *</label>
              <input className="form-control" type="number" min="0" step="0.01" placeholder="0.00" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">GST %</label>
              <CustomSelect 
                value={form.gst} 
                onChange={e => setForm({ ...form, gst: e.target.value })}
                options={GST_RATES.map(r => ({ value: r, label: `${r}%` }))}
              />
            </div>
          </div>

          {/* GST Preview */}
          {Number(form.amount) > 0 && (
            <div style={{ background: 'rgba(108,99,255,0.06)', border: '1px solid rgba(108,99,255,0.15)', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', fontSize: '13px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Base Amount:</span>
                <span>{formatCurrency(form.amount)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-muted)' }}>GST ({form.gst}%):</span>
                <span>+{formatCurrency(gstAmount)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', color: 'var(--rose)' }}>
                <span>Total:</span>
                <span>{formatCurrency(totalAmt)}</span>
              </div>
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category</label>
              <CustomSelect 
                value={form.category} 
                onChange={e => setForm({ ...form, category: e.target.value })}
                options={CATEGORIES}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input className="form-control" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <CustomSelect 
                value={form.paymentMethod} 
                onChange={e => setForm({ ...form, paymentMethod: e.target.value })}
                options={PAYMENT_METHODS}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Vendor</label>
              <input className="form-control" placeholder="Vendor/Supplier name" value={form.vendor} onChange={e => setForm({ ...form, vendor: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-control" rows={2} placeholder="Additional notes..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Expense"
        footer={<><button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button><button className="btn btn-danger" onClick={handleDelete}>Delete</button></>}>
        <p style={{ color: 'var(--text-secondary)' }}>Are you sure you want to delete this expense record?</p>
      </Modal>
    </div>
  );
};

export default Expenses;
