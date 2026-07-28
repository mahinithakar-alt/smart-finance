import React, { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';
import Modal from '../components/Modal';
import CustomSelect from '../components/CustomSelect';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2, Briefcase, CheckCircle } from 'lucide-react';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const formatCurrency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

const Salary = () => {
  const [salaries, setSalaries] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [saving, setSaving] = useState(false);
  const now = new Date();
  const [form, setForm] = useState({
    employeeName: '', designation: '', basicSalary: '',
    allowances: 0, deductions: 0, month: now.getMonth() + 1,
    year: now.getFullYear(), paymentMethod: 'Bank Transfer', notes: ''
  });

  const netSalary = Number(form.basicSalary) + Number(form.allowances) - Number(form.deductions);

  const fetchSalaries = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/salary?page=${page}&limit=10`);
      setSalaries(res.data.salaries);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch { toast.error('Failed to load salary records'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchSalaries(); }, [page]);

  const openAdd = () => {
    setEditItem(null);
    setForm({ employeeName: '', designation: '', basicSalary: '', allowances: 0, deductions: 0, month: now.getMonth() + 1, year: now.getFullYear(), paymentMethod: 'Bank Transfer', notes: '' });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({ employeeName: item.employeeName, designation: item.designation, basicSalary: item.basicSalary, allowances: item.allowances, deductions: item.deductions, month: item.month, year: item.year, paymentMethod: item.paymentMethod, notes: item.notes });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.employeeName || !form.basicSalary) return toast.error('Employee name and basic salary required');
    setSaving(true);
    try {
      if (editItem) { await api.put(`/salary/${editItem.id || editItem._id}`, form); toast.success('Salary record updated!'); }
      else { await api.post('/salary', form); toast.success('Salary record added!'); }
      setModalOpen(false);
      fetchSalaries();
    } catch (err) { toast.error(err.response?.data?.message || 'Error saving'); }
    finally { setSaving(false); }
  };

  const handleMarkPaid = async (id) => {
    try {
      await api.patch(`/salary/${id}/mark-paid`);
      toast.success('Marked as paid! ✅');
      fetchSalaries();
    } catch { toast.error('Failed'); }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/salary/${deleteId}`);
      toast.success('Record deleted');
      setDeleteId(null);
      fetchSalaries();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Salary Management</h1>
        <p>Track employee salaries and payments — {total} records</p>
      </div>

      <div className="page-toolbar">
        <div></div>
        <button id="add-salary-btn" className="btn btn-primary" onClick={openAdd}>
          <Plus size={16} /> Add Salary Record
        </button>
      </div>

      {loading ? (
        <div className="spinner-container"><div className="spinner"></div></div>
      ) : salaries.length === 0 ? (
        <div className="empty-state card">
          <Briefcase size={64} />
          <h3>No salary records yet</h3>
          <p>Add your first employee salary record</p>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Add Record</button>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Designation</th>
                <th>Month/Year</th>
                <th style={{ textAlign: 'right' }}>Basic</th>
                <th style={{ textAlign: 'right' }}>Allowances</th>
                <th style={{ textAlign: 'right' }}>Deductions</th>
                <th style={{ textAlign: 'right' }}>Net Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {salaries.map(s => (
                <tr key={s.id || s._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--gradient-amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '13px', color: 'var(--bg-primary)', flexShrink: 0 }}>
                        {s.employeeName[0].toUpperCase()}
                      </div>
                      <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{s.employeeName}</span>
                    </div>
                  </td>
                  <td>{s.designation || '—'}</td>
                  <td>{MONTHS[s.month - 1]} {s.year}</td>
                  <td style={{ textAlign: 'right' }}>{formatCurrency(s.basicSalary)}</td>
                  <td style={{ textAlign: 'right', color: 'var(--teal)' }}>+{formatCurrency(s.allowances)}</td>
                  <td style={{ textAlign: 'right', color: 'var(--rose)' }}>-{formatCurrency(s.deductions)}</td>
                  <td style={{ textAlign: 'right', fontWeight: '800', fontSize: '15px', color: 'var(--purple-light)' }}>{formatCurrency(s.netSalary)}</td>
                  <td>
                    <span className={`badge ${s.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>{s.status}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {s.status !== 'Paid' && (
                        <button className="icon-btn btn-sm" onClick={() => handleMarkPaid(s.id || s._id)} style={{ color: 'var(--teal)' }} title="Mark Paid"><CheckCircle size={14} /></button>
                      )}
                      <button className="icon-btn btn-sm" onClick={() => openEdit(s)}><Edit2 size={22} /></button>
                      <button className="icon-btn btn-sm" onClick={() => setDeleteId(s.id || s._id)} style={{ color: 'var(--rose)' }}><Trash2 size={22} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? 'Edit Salary Record' : 'Add Salary Record'}
        footer={<><button className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : editItem ? 'Update' : 'Add Record'}</button></>}>
        <form onSubmit={handleSave}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Employee Name *</label>
              <input className="form-control" placeholder="John Doe" value={form.employeeName} onChange={e => setForm({ ...form, employeeName: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Designation</label>
              <input className="form-control" placeholder="e.g. Manager" value={form.designation} onChange={e => setForm({ ...form, designation: e.target.value })} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Month</label>
              <CustomSelect 
                value={form.month} 
                onChange={e => setForm({ ...form, month: e.target.value })}
                options={MONTHS.map((m, i) => ({ value: i + 1, label: m }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Year</label>
              <input className="form-control" type="number" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Basic Salary (₹) *</label>
              <input className="form-control" type="number" min="0" placeholder="0" value={form.basicSalary} onChange={e => setForm({ ...form, basicSalary: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Allowances (₹)</label>
              <input className="form-control" type="number" min="0" placeholder="0" value={form.allowances} onChange={e => setForm({ ...form, allowances: e.target.value })} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Deductions (₹)</label>
              <input className="form-control" type="number" min="0" placeholder="0" value={form.deductions} onChange={e => setForm({ ...form, deductions: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <CustomSelect 
                value={form.paymentMethod} 
                onChange={e => setForm({ ...form, paymentMethod: e.target.value })}
                options={['Cash', 'Bank Transfer', 'UPI', 'Cheque']}
              />
            </div>
          </div>

          {/* Net Salary Preview */}
          {Number(form.basicSalary) > 0 && (
            <div style={{ background: 'rgba(108,99,255,0.06)', border: '1px solid rgba(108,99,255,0.15)', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px' }}>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>Net Salary Preview</div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: 'var(--purple-light)' }}>{formatCurrency(netSalary)}</div>
            </div>
          )}
        </form>
      </Modal>

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Salary Record"
        footer={<><button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button><button className="btn btn-danger" onClick={handleDelete}>Delete</button></>}>
        <p style={{ color: 'var(--text-secondary)' }}>Are you sure you want to delete this salary record?</p>
      </Modal>
    </div>
  );
};

export default Salary;
