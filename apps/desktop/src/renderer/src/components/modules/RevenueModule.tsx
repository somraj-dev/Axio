import { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  IndianRupee, TrendingUp, TrendingDown, DollarSign, Calendar, Plus, 
  Search, FileText, CheckCircle2, AlertCircle, X, Download 
} from 'lucide-react';
import { cn, generateId, formatCurrency } from '@/lib/utils';

interface Invoice {
  id: string;
  invoiceNo: string;
  patientName: string;
  patientId: string;
  amount: number;
  paymentMethod: 'UPI' | 'Card' | 'Cash' | 'Insurance';
  status: 'Paid' | 'Unpaid' | 'Partial';
  date: string;
  items: { description: string; quantity: number; rate: number }[];
}

const REVENUE_DATA = [
  { day: 'Mon', revenue: 42000 },
  { day: 'Tue', revenue: 38000 },
  { day: 'Wed', revenue: 54000 },
  { day: 'Thu', revenue: 49000 },
  { day: 'Fri', revenue: 68000 },
  { day: 'Sat', revenue: 35000 },
  { day: 'Sun', revenue: 15000 },
];

const DEFAULT_INVOICES: Invoice[] = [
  {
    id: 'inv-1',
    invoiceNo: 'INV-2026-1042',
    patientName: 'Amit Patel',
    patientId: 'AX-83101',
    amount: 24560,
    paymentMethod: 'Insurance',
    status: 'Paid',
    date: '2026-06-01',
    items: [
      { description: 'Cardiology Consultation', quantity: 1, rate: 1500 },
      { description: 'ECG Lab Test Diagnostics', quantity: 1, rate: 1200 },
      { description: 'Semi-Private Room (Ward B)', quantity: 3, rate: 6000 },
      { description: 'Consumables & Nursing Care', quantity: 1, rate: 3860 }
    ]
  },
  {
    id: 'inv-2',
    invoiceNo: 'INV-2026-1043',
    patientName: 'Rohan Sharma',
    patientId: 'AX-83102',
    amount: 18200,
    paymentMethod: 'Card',
    status: 'Paid',
    date: '2026-06-01',
    items: [
      { description: 'Laparoscopic Surgery Charge', quantity: 1, rate: 14500 },
      { description: 'Post-op Ward Bed daycare', quantity: 1, rate: 3700 }
    ]
  },
  {
    id: 'inv-3',
    invoiceNo: 'INV-2026-1044',
    patientName: 'Sunita Rao',
    patientId: 'AX-83103',
    amount: 5400,
    paymentMethod: 'UPI',
    status: 'Paid',
    date: '2026-05-30',
    items: [
      { description: 'Endocrinology Consultation', quantity: 1, rate: 2000 },
      { description: 'TSH Blood Test Profile', quantity: 1, rate: 3400 }
    ]
  },
  {
    id: 'inv-4',
    invoiceNo: 'INV-2026-1045',
    patientName: 'Aisha Khan',
    patientId: 'AX-83104',
    amount: 8750,
    paymentMethod: 'UPI',
    status: 'Unpaid',
    date: '2026-06-01',
    items: [
      { description: 'ER Consultation & Triage', quantity: 1, rate: 2500 },
      { description: 'Diagnostics: CBC Blood panel', quantity: 1, rate: 3000 },
      { description: 'IV Fluids & Administration', quantity: 1, rate: 3250 }
    ]
  }
];

export function RevenueModule() {
  const [invoices, setInvoices] = useState<Invoice[]>(DEFAULT_INVOICES);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | Invoice['status']>('All');
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string>('inv-1');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newInv, setNewInv] = useState({
    patientName: '',
    patientId: 'AX-',
    paymentMethod: 'UPI' as Invoice['paymentMethod'],
    status: 'Unpaid' as Invoice['status'],
    itemDesc: 'Consultation Fee',
    itemRate: '1500',
  });

  const selectedInvoice = invoices.find(inv => inv.id === selectedInvoiceId) || invoices[0];

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInv.patientName) return;

    const rate = parseInt(newInv.itemRate) || 0;
    const invNo = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newInvoiceObj: Invoice = {
      id: `inv-${generateId()}`,
      invoiceNo: invNo,
      patientName: newInv.patientName,
      patientId: newInv.patientId || `AX-${Math.floor(10000 + Math.random() * 90000)}`,
      amount: rate,
      paymentMethod: newInv.paymentMethod,
      status: newInv.status,
      date: new Date().toISOString().split('T')[0],
      items: [
        { description: newInv.itemDesc, quantity: 1, rate }
      ]
    };

    setInvoices([newInvoiceObj, ...invoices]);
    setSelectedInvoiceId(newInvoiceObj.id);
    setIsModalOpen(false);
    // Reset Form
    setNewInv({
      patientName: '',
      patientId: 'AX-',
      paymentMethod: 'UPI',
      status: 'Unpaid',
      itemDesc: 'Consultation Fee',
      itemRate: '1500',
    });
  };

  const handleMarkAsPaid = (id: string) => {
    setInvoices(invoices.map(inv => 
      inv.id === id ? { ...inv, status: 'Paid' } : inv
    ));
  };

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = inv.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          inv.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inv.patientId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Invoice['status']) => {
    switch (status) {
      case 'Paid':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">Paid</span>;
      case 'Unpaid':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-50 text-red-600 border border-red-100">Unpaid</span>;
      case 'Partial':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-600 border border-amber-100">Partial</span>;
    }
  };

  return (
    <div className="h-full flex flex-col bg-ws-bg overflow-hidden p-5 space-y-5">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base font-bold text-ws-text-primary">Revenue Cycle Management</h1>
          <p className="text-xs text-ws-text-muted mt-0.5">Track invoices, billing collections, payment methods, and claim settlement rates.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-ws-accent-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Invoice</span>
        </button>
      </div>

      {/* Top row: Metrics cards + Bar chart */}
      <div className="grid grid-cols-3 gap-5 shrink-0">
        {/* Metric Cards column */}
        <div className="grid grid-cols-2 gap-4">
          <div className="ws-card p-4 flex flex-col justify-between">
            <span className="text-[10px] text-ws-text-muted font-bold uppercase">Total Collected</span>
            <div className="text-base font-bold text-ws-text-primary font-mono mt-2">{formatCurrency(189420)}</div>
            <span className="text-[9px] text-ws-accent-green font-medium flex items-center gap-0.5 mt-2">
              <TrendingUp className="w-3 h-3" /> +12.4% vs last week
            </span>
          </div>

          <div className="ws-card p-4 flex flex-col justify-between">
            <span className="text-[10px] text-ws-text-muted font-bold uppercase">Unrealized Revenue</span>
            <div className="text-base font-bold text-ws-text-primary font-mono mt-2">{formatCurrency(8750)}</div>
            <span className="text-[9px] text-ws-accent-red font-medium flex items-center gap-0.5 mt-2">
              <TrendingDown className="w-3 h-3" /> 4.2% pending OPD
            </span>
          </div>

          <div className="ws-card p-4 flex flex-col justify-between">
            <span className="text-[10px] text-ws-text-muted font-bold uppercase">Average AR Days</span>
            <div className="text-base font-bold text-ws-text-primary font-mono mt-2">12.8 Days</div>
            <span className="text-[9px] text-ws-accent-green font-medium flex items-center gap-0.5 mt-2">
              <TrendingUp className="w-3 h-3" /> Down from 14.5d
            </span>
          </div>

          <div className="ws-card p-4 flex flex-col justify-between">
            <span className="text-[10px] text-ws-text-muted font-bold uppercase">Settled Claims</span>
            <div className="text-base font-bold text-ws-text-primary font-mono mt-2">92.4%</div>
            <span className="text-[9px] text-ws-accent-green font-medium flex items-center gap-0.5 mt-2">
              <TrendingUp className="w-3 h-3" /> +0.8% processing speed
            </span>
          </div>
        </div>

        {/* Recharts chart card */}
        <div className="ws-card p-4 col-span-2 flex flex-col justify-between h-[160px]">
          <h3 className="text-[11px] font-bold text-ws-text-primary uppercase tracking-wider mb-2">Weekly Revenue Trends</h3>
          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_DATA} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7f0" />
                <XAxis dataKey="day" tick={{ fontSize: 9 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 9 }} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ fontSize: '10px', background: '#ffffff', border: '1px solid #e5e7f0', borderRadius: '6px' }}
                  formatter={(value: any) => [`₹${value.toLocaleString()}`, 'Revenue']}
                />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Main section: Invoices list & Selected Invoice PDF-view */}
      <div className="flex-1 flex gap-5 overflow-hidden">
        {/* Invoice table panel */}
        <div className="flex-1 ws-card bg-ws-surface flex flex-col overflow-hidden">
          {/* Table Toolbar */}
          <div className="p-3.5 border-b border-ws-border bg-ws-surface-secondary/20 flex items-center justify-between gap-3">
            <div className="relative w-72">
              <Search className="w-3.5 h-3.5 text-ws-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Invoice #, Patient name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-ws-surface-secondary border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue/40"
              />
            </div>
            <div className="flex gap-1">
              {(['All', 'Paid', 'Unpaid'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={cn(
                    "px-2.5 py-1 rounded-md text-[10px] font-semibold transition-colors",
                    statusFilter === tab
                      ? "bg-ws-accent-blue-light text-ws-accent-blue font-bold"
                      : "text-ws-text-secondary hover:bg-ws-surface-secondary"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Table List */}
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ws-border text-[10px] font-semibold text-ws-text-muted uppercase bg-ws-surface-secondary/40">
                  <th className="p-3 pl-4">Invoice No</th>
                  <th className="p-3">Patient</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Method</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ws-border-light">
                {filteredInvoices.map((inv) => (
                  <tr 
                    key={inv.id} 
                    onClick={() => setSelectedInvoiceId(inv.id)}
                    className={cn(
                      "hover:bg-ws-sidebar-hover/40 transition-colors cursor-pointer",
                      selectedInvoiceId === inv.id && "bg-ws-accent-blue-bg/25"
                    )}
                  >
                    <td className="p-3 pl-4 font-semibold text-xs text-ws-text-primary font-mono">{inv.invoiceNo}</td>
                    <td className="p-3">
                      <div>
                        <div className="font-semibold text-xs text-ws-text-primary">{inv.patientName}</div>
                        <div className="text-[10px] font-mono text-ws-text-muted mt-0.5">{inv.patientId}</div>
                      </div>
                    </td>
                    <td className="p-3 font-semibold text-xs text-ws-text-primary font-mono">{formatCurrency(inv.amount)}</td>
                    <td className="p-3 text-xs text-ws-text-secondary font-mono">{inv.paymentMethod}</td>
                    <td className="p-3 text-xs text-ws-text-muted font-mono">{inv.date}</td>
                    <td className="p-3">{getStatusBadge(inv.status)}</td>
                  </tr>
                ))}
                {filteredInvoices.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-ws-text-muted text-xs">No invoices matching filters</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Invoice preview */}
        {selectedInvoice && (
          <div className="w-[360px] shrink-0 ws-card bg-ws-surface flex flex-col justify-between overflow-hidden">
            {/* Invoice Top */}
            <div>
              <div className="p-4 border-b border-ws-border bg-ws-surface-secondary/40 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-bold text-ws-text-muted uppercase font-mono">Invoice Preview</span>
                  <div className="font-semibold text-xs text-ws-text-primary font-mono mt-0.5">{selectedInvoice.invoiceNo}</div>
                </div>
                <button className="p-1.5 rounded-lg border border-ws-border hover:bg-ws-surface text-ws-text-muted hover:text-ws-text-primary transition-colors">
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Patient Details & Items */}
              <div className="p-4 space-y-4">
                <div className="text-xs text-ws-text-secondary leading-relaxed">
                  <div>Patient: <strong className="text-ws-text-primary">{selectedInvoice.patientName}</strong></div>
                  <div>Axio ID: <strong className="text-ws-text-primary font-mono">{selectedInvoice.patientId}</strong></div>
                  <div>Billing Date: <strong className="text-ws-text-primary font-mono">{selectedInvoice.date}</strong></div>
                  <div>Method: <strong className="text-ws-text-primary">{selectedInvoice.paymentMethod}</strong></div>
                </div>

                {/* Line Items table */}
                <div className="space-y-2 border-t border-ws-border-light pt-3">
                  <span className="text-[9px] font-bold text-ws-text-muted uppercase block">Itemized charges</span>
                  <div className="max-h-[160px] overflow-y-auto space-y-1.5 pr-1">
                    {selectedInvoice.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-start text-[11px] font-mono leading-tight">
                        <div className="text-ws-text-secondary max-w-[200px] truncate">
                          {item.description} <span className="text-ws-text-placeholder">x{item.quantity}</span>
                        </div>
                        <span className="font-semibold text-ws-text-primary">{formatCurrency(item.quantity * item.rate)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-ws-border bg-ws-surface-secondary/20 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-bold font-mono">
                <span className="text-ws-text-primary">Total Billable</span>
                <span className="text-ws-accent-blue">{formatCurrency(selectedInvoice.amount)}</span>
              </div>

              {selectedInvoice.status !== 'Paid' ? (
                <button
                  onClick={() => handleMarkAsPaid(selectedInvoice.id)}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Mark as Paid (UPI/Cash)
                </button>
              ) : (
                <div className="p-2.5 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-lg text-center text-xs font-semibold flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Invoice fully settled
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* New Invoice Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-dropdown border border-ws-border w-full max-w-[400px] overflow-hidden">
            <div className="px-5 py-4 border-b border-ws-border flex items-center justify-between bg-ws-surface-secondary/50">
              <h3 className="font-bold text-sm text-ws-text-primary">Generate Fresh Invoice</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md hover:bg-ws-surface-secondary text-ws-text-muted hover:text-ws-text-primary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateInvoice} className="p-5 space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Patient Full Name *</label>
                <input
                  type="text"
                  required
                  value={newInv.patientName}
                  onChange={(e) => setNewInv({ ...newInv, patientName: e.target.value })}
                  placeholder="Amit Patel"
                  className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Patient AxioID</label>
                  <input
                    type="text"
                    value={newInv.patientId}
                    onChange={(e) => setNewInv({ ...newInv, patientId: e.target.value })}
                    placeholder="AX-83101"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Payment Method</label>
                  <select
                    value={newInv.paymentMethod}
                    onChange={(e) => setNewInv({ ...newInv, paymentMethod: e.target.value as any })}
                    className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                  >
                    <option value="UPI">UPI Transfer</option>
                    <option value="Card">Credit/Debit Card</option>
                    <option value="Cash">Cash Handover</option>
                    <option value="Insurance">Insurance Pre-Auth</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-ws-border-light pt-3">
                <div className="col-span-2 space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Billable Item</label>
                  <input
                    type="text"
                    value={newInv.itemDesc}
                    onChange={(e) => setNewInv({ ...newInv, itemDesc: e.target.value })}
                    placeholder="Consultation Fee"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Price (INR)</label>
                  <input
                    type="number"
                    value={newInv.itemRate}
                    onChange={(e) => setNewInv({ ...newInv, itemRate: e.target.value })}
                    placeholder="1500"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Settlement Status</label>
                <select
                  value={newInv.status}
                  onChange={(e) => setNewInv({ ...newInv, status: e.target.value as any })}
                  className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                >
                  <option value="Unpaid">Unpaid / Awaiting UPI</option>
                  <option value="Paid">Cleared / Settled</option>
                  <option value="Partial">Partially Settled</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-ws-border">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3.5 py-2 border border-ws-border rounded-lg text-xs font-semibold text-ws-text-secondary hover:bg-ws-surface-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-ws-accent-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Create Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
