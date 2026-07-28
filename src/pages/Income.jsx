import React, { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';
import Modal from '../components/Modal';
import CustomSelect from '../components/CustomSelect';
import toast from 'react-hot-toast';
import { Plus, Search, Edit2, Trash2, TrendingUp, Filter } from 'lucide-react';

const CATEGORIES = ['Sales', 'Service', 'Consulting', 'Freelance', 'Investment', 'Rental', 'Other'];
const PAYMENT_METHODS = ['Cash', 'Bank Transfer', 'UPI', 'Cheque', 'Card', 'Other'];

const formatCurrency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

const Income = () => {
  const [income, setIncome] = useState([]);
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
    title: '', amount: '', category: 'Sales', date: new Date().toISOString().split('T')[0],
    paymentMethod: 'Cash', notes: '', reference: ''
  });

  const fetchIncome = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/income?search=${search}&category=${category}&page=${page}&limit=10`);
      setIncome(res.data.income);
      setTotal(res.data.total);
      setPages(res.data.pages);
      setTotalAmount(res.data.totalAmount);
    } catch { toast.error('Failed to load income'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchIncome(); }, [search, category, page]);

  const openAdd = () => {
    setEditItem(null);
    setForm({ title: '', amount: '', category: 'Sales', date: new Date().toISOString().split('T')[0], paymentMethod: 'Cash', notes: '', reference: '' });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({ title: item.title, amount: item.amount, category: item.category, date: item.date.split('T')[0], paymentMethod: item.paymentMethod, notes: item.notes, reference: item.reference });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return toast.error('Title and amount required');
    setSaving(true);
    try {
      if (editItem) { await api.put(`/income/${editItem.id || editItem._id}`, form); toast.success('Income updated!'); }
      else { await api.post('/income', form); toast.success('Income added!'); }
      setModalOpen(false);
      fetchIncome();
    } catch (err) { toast.error(err.response?.data?.message || 'Error saving'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/income/${deleteId}`);
      toast.success('Income deleted');
      setDeleteId(null);
      fetchIncome();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Income Management</h1>
        <p>Total Recorded: <strong style={{ color: 'var(--teal)' }}>{formatCurrency(totalAmount)}</strong></p>
      </div>

      {/* Summary Card */}
      <div className="card mb-6" style={{ background: 'rgba(0,212,170,0.06)', borderColor: 'rgba(0,212,170,0.2)', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'rgba(0,212,170,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--teal)' }}>
          <TrendingUp size={24} />
        </div>
        <div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Total Income Recorded</div>
          <div style={{ fontSize: '32px', fontWeight: '800', color: 'var(--teal)' }}>{formatCurrency(totalAmount)}</div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{total} transactions</div>
        </div>
      </div>

      <div className="page-toolbar">
        <div className="search-input-wrapper">
          <Search size={16} />
          <input className="search-input" placeholder="Search income..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <div className="filters-row">
          <CustomSelect 
            value={category} 
            onChange={e => { setCategory(e.target.value); setPage(1); }}
            options={[{ value: '', label: 'All Categories' }, ...CATEGORIES]}
            style={{ width: '200px' }}
          />
          <button id="add-income-btn" className="btn btn-primary" onClick={openAdd}>
            <Plus size={16} /> Add Income
          </button>
        </div>
      </div>

      {loading ? (
        <div className="spinner-container"><div className="spinner"></div></div>
      ) : income.length === 0 ? (
        <div className="empty-state card">
          <TrendingUp size={64} />
          <h3>No income records yet</h3>
          <p>Start recording your income to track earnings</p>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Add Income</button>
        </div>
      ) : (
        <>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Payment Method</th>
                  <th>Date</th>
                  <th>Reference</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {income.map(item => (
                  <tr key={item.id || item._id}>
                    <td style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{item.title}</td>
                    <td><span className="badge badge-success">{item.category}</span></td>
                    <td>{item.paymentMethod}</td>
                    <td>{new Date(item.date).toLocaleDateString('en-IN')}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{item.reference || '—'}</td>
                    <td style={{ textAlign: 'right', fontWeight: '800', color: 'var(--teal)', fontSize: '15px' }}>
                      +{formatCurrency(item.amount)}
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

          {pages > 1 && (
            <div className="pagination">
              <button className="page-btn" onClick={() => setPage(p => p - 1)} disabled={page === 1}>←</button>
              {Array.from({ length: Math.min(pages, 5) }, (_, i) => (
                <button key={i + 1} className={`page-btn ${page === i + 1 ? 'active' : ''}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
              ))}
              <button className="page-btn" onClick={() => setPage(p => p + 1)} disabled={page === pages}>→</button>
            </div>
          )}
        </>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? 'Edit Income' : 'Add Income'}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button className="btn btn-success" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : editItem ? 'Update' : 'Add Income'}
            </button>
          </>
        }
      >
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input className="form-control" placeholder="e.g. Website Project Payment" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Amount (₹) *</label>
              <input className="form-control" type="number" min="0" step="0.01" placeholder="0.00" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <CustomSelect 
                value={form.category} 
                onChange={e => setForm({ ...form, category: e.target.value })}
                options={CATEGORIES}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input className="form-control" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <CustomSelect 
                value={form.paymentMethod} 
                onChange={e => setForm({ ...form, paymentMethod: e.target.value })}
                options={PAYMENT_METHODS}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Reference / Invoice No.</label>
            <input className="form-control" placeholder="Optional reference number" value={form.reference} onChange={e => setForm({ ...form, reference: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-control" rows={2} placeholder="Additional notes..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Income"
        footer={<><button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button><button className="btn btn-danger" onClick={handleDelete}>Delete</button></>}>
        <p style={{ color: 'var(--text-secondary)' }}>Are you sure you want to delete this income record?</p>
      </Modal>
    </div>
  );
};

export default Income;
