import React, { useState, useEffect, useRef } from 'react';
import { api } from '../context/AuthContext';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/Modal';
import CustomSelect from '../components/CustomSelect';
import toast from 'react-hot-toast';
import { Plus, Search, Edit2, Trash2, FileText, Download, CheckCircle, Eye, X } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const formatCurrency = (n) => `₹${Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

const STATUS_COLORS = { Draft: 'badge-muted', Sent: 'badge-info', Paid: 'badge-success', Overdue: 'badge-danger', Cancelled: 'badge-muted' };

const Invoices = () => {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewInvoice, setViewInvoice] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({
    customer: '', dueDate: '', notes: '', terms: 'Payment due within 30 days.',
    items: [{ description: '', quantity: 1, rate: 0, gst: 0 }]
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [invRes, custRes] = await Promise.all([
        api.get(`/invoices?status=${statusFilter}&page=${page}&limit=10`),
        api.get('/customers?limit=100')
      ]);
      setInvoices(invRes.data.invoices);
      setTotal(invRes.data.total);
      setPages(invRes.data.pages);
      setCustomers(custRes.data.customers);
    } catch { toast.error('Failed to load invoices'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, [statusFilter, page]);

  const addItem = () => setForm({ ...form, items: [...form.items, { description: '', quantity: 1, rate: 0, gst: 0 }] });
  const removeItem = (i) => setForm({ ...form, items: form.items.filter((_, idx) => idx !== i) });
  const updateItem = (i, field, value) => {
    const items = [...form.items];
    items[i][field] = value;
    setForm({ ...form, items });
  };

  const calcSubtotal = () => form.items.reduce((s, it) => s + (Number(it.quantity) * Number(it.rate)), 0);
  const calcGSTTotal = () => form.items.reduce((s, it) => s + ((Number(it.quantity) * Number(it.rate)) * Number(it.gst) / 100), 0);
  const calcTotal = () => calcSubtotal() + calcGSTTotal();

  const getDefaultDueDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().split('T')[0];
  };

  const openAdd = () => {
    setEditItem(null);
    setForm({ customer: '', dueDate: getDefaultDueDate(), notes: '', terms: 'Payment due within 30 days.', items: [{ description: '', quantity: 1, rate: 0, gst: 0 }] });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.customer || !form.dueDate) return toast.error('Customer and due date required');
    if (form.items.some(it => !it.description)) return toast.error('All items need a description');
    setSaving(true);
    try {
      if (editItem) { await api.put(`/invoices/${editItem.id || editItem._id}`, form); toast.success('Invoice updated!'); }
      else { await api.post('/invoices', form); toast.success('Invoice created!'); }
      setModalOpen(false);
      fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Error saving'); }
    finally { setSaving(false); }
  };

  const handleMarkPaid = async (id) => {
    try {
      await api.patch(`/invoices/${id}/mark-paid`);
      toast.success('Invoice marked as paid! ✅');
      fetchData();
    } catch { toast.error('Failed to update status'); }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/invoices/${deleteId}`);
      toast.success('Invoice deleted');
      setDeleteId(null);
      fetchData();
    } catch { toast.error('Delete failed'); }
  };

  const downloadPDF = (invoice) => {
    const doc = new jsPDF();
    const companyName = user?.company || user?.name || 'SmartFinance';

    // Header
    doc.setFillColor(108, 99, 255);
    doc.rect(0, 0, 220, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('INVOICE', 14, 20);
    doc.setFontSize(11);
    doc.text(invoice.invoiceNo, 14, 30);

    // Company & Customer Info
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('From:', 14, 55);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(companyName, 14, 63);
    if (user?.email) doc.text(user.email, 14, 70);
    if (user?.gstin) doc.text(`GSTIN: ${user.gstin}`, 14, 77);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Bill To:', 120, 55);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(invoice.customer?.name || '', 120, 63);
    if (invoice.customer?.email) doc.text(invoice.customer.email, 120, 70);
    if (invoice.customer?.phone) doc.text(invoice.customer.phone, 120, 77);

    doc.setFontSize(10);
    doc.text(`Issue Date: ${new Date(invoice.issueDate).toLocaleDateString('en-IN')}`, 120, 90);
    doc.text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString('en-IN')}`, 120, 97);
    doc.text(`Status: ${invoice.status}`, 120, 104);

    // Items Table
    autoTable(doc, {
      startY: 115,
      head: [['#', 'Description', 'Qty', 'Rate', 'GST%', 'Amount']],
      body: invoice.items.map((it, i) => [
        i + 1, it.description, it.quantity,
        `₹${Number(it.rate).toLocaleString('en-IN')}`,
        `${it.gst}%`,
        `₹${Number(it.amount).toLocaleString('en-IN')}`
      ]),
      headStyles: { fillColor: [108, 99, 255], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [249, 249, 255] },
      styles: { font: 'helvetica', fontSize: 10 },
    });

    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(10);
    doc.text(`Subtotal: ${formatCurrency(invoice.subtotal)}`, 140, finalY);
    doc.text(`GST Total: ${formatCurrency(invoice.gstTotal)}`, 140, finalY + 8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(108, 99, 255);
    doc.text(`TOTAL: ${formatCurrency(invoice.total)}`, 140, finalY + 20);

    if (invoice.notes) {
      doc.setTextColor(40, 40, 40);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text(`Notes: ${invoice.notes}`, 14, finalY + 30);
    }

    doc.save(`${invoice.invoiceNo}.pdf`);
    toast.success('PDF Downloaded!');
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Invoice Management</h1>
        <p>{total} total invoices</p>
      </div>

      <div className="page-toolbar">
        <div className="filters-row">
          {['', 'Draft', 'Sent', 'Paid', 'Overdue'].map(s => (
            <button key={s} className={`btn ${statusFilter === s ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              onClick={() => { setStatusFilter(s); setPage(1); }}>
              {s || 'All'}
            </button>
          ))}
        </div>
        <button id="create-invoice-btn" className="btn btn-primary" onClick={openAdd}>
          <Plus size={16} /> Create Invoice
        </button>
      </div>

      {loading ? (
        <div className="spinner-container"><div className="spinner"></div></div>
      ) : invoices.length === 0 ? (
        <div className="empty-state card">
          <FileText size={64} />
          <h3>No invoices yet</h3>
          <p>Create your first professional invoice</p>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Create Invoice</button>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Invoice No.</th>
                <th>Customer</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv => (
                <tr key={inv.id || inv._id}>
                  <td style={{ fontWeight: '700', color: 'var(--purple-light)' }}>{inv.invoiceNo}</td>
                  <td style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{inv.customer?.name || '—'}</td>
                  <td>{new Date(inv.issueDate).toLocaleDateString('en-IN')}</td>
                  <td>{new Date(inv.dueDate).toLocaleDateString('en-IN')}</td>
                  <td><span className={`badge ${STATUS_COLORS[inv.status]}`}>{inv.status}</span></td>
                  <td style={{ textAlign: 'right', fontWeight: '800', fontSize: '15px' }}>{formatCurrency(inv.total)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="icon-btn btn-sm" onClick={() => setViewInvoice(inv)} title="View"><Eye size={14} /></button>
                      <button className="icon-btn btn-sm" onClick={() => downloadPDF(inv)} title="Download PDF"><Download size={14} /></button>
                      {inv.status !== 'Paid' && (
                        <button className="icon-btn btn-sm" onClick={() => handleMarkPaid(inv.id || inv._id)} title="Mark Paid" style={{ color: 'var(--teal)' }}>
                          <CheckCircle size={14} />
                        </button>
                      )}
                      <button className="icon-btn btn-sm" onClick={() => setDeleteId(inv.id || inv._id)} title="Delete" style={{ color: 'var(--rose)' }}>
                        <Trash2 size={22} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create Invoice Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? 'Edit Invoice' : 'Create Invoice'} size="modal-xl"
        footer={<><button className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Create Invoice'}</button></>}>
        <form onSubmit={handleSave}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Customer *</label>
              <CustomSelect 
                value={form.customer} 
                onChange={e => setForm({ ...form, customer: e.target.value })}
                options={[{ value: '', label: 'Select Customer' }, ...customers.map(c => ({ value: c.id || c._id, label: c.name }))]}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Due Date *</label>
              <input className="form-control" type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} required />
            </div>
          </div>

          {/* Items */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <label className="form-label mb-0">Line Items</label>
              <button type="button" className="btn btn-secondary btn-sm" onClick={addItem}><Plus size={14} /> Add Item</button>
            </div>

            <div className="table-container">
              <table className="table" style={{ fontSize: '13px' }}>
                <thead>
                  <tr>
                    <th style={{ width: '40%' }}>Description</th>
                    <th>Qty</th>
                    <th>Rate (₹)</th>
                    <th>GST %</th>
                    <th style={{ textAlign: 'right' }}>Amount</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {form.items.map((item, i) => (
                    <tr key={i}>
                      <td><input className="form-control" style={{ padding: '6px 10px' }} placeholder="Item description" value={item.description} onChange={e => updateItem(i, 'description', e.target.value)} /></td>
                      <td><input className="form-control" style={{ padding: '6px 10px', width: '60px' }} type="number" min="1" value={item.quantity} onChange={e => updateItem(i, 'quantity', e.target.value)} /></td>
                      <td><input className="form-control" style={{ padding: '6px 10px', width: '90px' }} type="number" min="0" value={item.rate} onChange={e => updateItem(i, 'rate', e.target.value)} /></td>
                      <td>
                        <CustomSelect 
                          value={item.gst} 
                          onChange={e => updateItem(i, 'gst', e.target.value)}
                          options={[0, 5, 12, 18, 28].map(r => ({ value: r, label: `${r}%` }))}
                          style={{ minWidth: '80px' }}
                        />
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: '600' }}>
                        {formatCurrency(Number(item.quantity) * Number(item.rate))}
                      </td>
                      <td>
                        {form.items.length > 1 && (
                          <button type="button" className="icon-btn" onClick={() => removeItem(i)} style={{ color: 'var(--rose)' }}><X size={14} /></button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
              <div style={{ minWidth: '240px', background: 'var(--bg-card)', borderRadius: '8px', padding: '16px', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Subtotal:</span>
                  <span>{formatCurrency(calcSubtotal())}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>GST Total:</span>
                  <span>+{formatCurrency(calcGSTTotal())}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: '800', color: 'var(--purple-light)', borderTop: '1px solid var(--border)', paddingTop: '8px' }}>
                  <span>Total:</span>
                  <span>{formatCurrency(calcTotal())}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea className="form-control" rows={2} placeholder="Notes for the customer..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Terms & Conditions</label>
              <textarea className="form-control" rows={2} value={form.terms} onChange={e => setForm({ ...form, terms: e.target.value })} />
            </div>
          </div>
        </form>
      </Modal>

      {/* View Invoice Modal */}
      {viewInvoice && (
        <Modal isOpen={!!viewInvoice} onClose={() => setViewInvoice(null)} title={`Invoice ${viewInvoice.invoiceNo}`} size="modal-lg"
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setViewInvoice(null)}>Close</button>
              <button className="btn btn-primary" onClick={() => downloadPDF(viewInvoice)}><Download size={16} /> Download PDF</button>
            </>
          }>
          <div style={{ fontSize: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <div style={{ fontWeight: '700', fontSize: '16px', color: 'var(--purple-light)', marginBottom: '4px' }}>{viewInvoice.invoiceNo}</div>
                <span className={`badge ${STATUS_COLORS[viewInvoice.status]}`}>{viewInvoice.status}</span>
              </div>
              <div style={{ textAlign: 'right', color: 'var(--text-muted)' }}>
                <div>Issue: {new Date(viewInvoice.issueDate).toLocaleDateString('en-IN')}</div>
                <div>Due: {new Date(viewInvoice.dueDate).toLocaleDateString('en-IN')}</div>
              </div>
            </div>

            <div className="form-row" style={{ marginBottom: '16px' }}>
              <div className="card" style={{ padding: '14px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>CUSTOMER</div>
                <div style={{ fontWeight: '700' }}>{viewInvoice.customer?.name}</div>
                <div style={{ color: 'var(--text-muted)' }}>{viewInvoice.customer?.email}</div>
              </div>
            </div>

            <div className="table-container" style={{ marginBottom: '16px' }}>
              <table className="table" style={{ fontSize: '13px' }}>
                <thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>GST</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
                <tbody>
                  {viewInvoice.items.map((it, i) => (
                    <tr key={i}>
                      <td>{it.description}</td>
                      <td>{it.quantity}</td>
                      <td>{formatCurrency(it.rate)}</td>
                      <td>{it.gst}%</td>
                      <td style={{ textAlign: 'right', fontWeight: '600' }}>{formatCurrency(it.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <div style={{ minWidth: '220px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', color: 'var(--text-muted)' }}>
                  <span>Subtotal:</span><span>{formatCurrency(viewInvoice.subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', color: 'var(--text-muted)' }}>
                  <span>GST:</span><span>+{formatCurrency(viewInvoice.gstTotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '800', fontSize: '18px', color: 'var(--purple-light)', borderTop: '1px solid var(--border)', paddingTop: '8px' }}>
                  <span>Total:</span><span>{formatCurrency(viewInvoice.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Invoice"
        footer={<><button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button><button className="btn btn-danger" onClick={handleDelete}>Delete</button></>}>
        <p style={{ color: 'var(--text-secondary)' }}>Are you sure you want to delete this invoice? This action cannot be undone.</p>
      </Modal>
    </div>
  );
};

export default Invoices;
