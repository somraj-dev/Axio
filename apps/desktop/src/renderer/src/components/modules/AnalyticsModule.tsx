import { useState } from 'react';
import { 
  FlaskConical, Search, Plus, Filter, FileText, CheckCircle2, 
  AlertTriangle, ArrowDown, ArrowUp, X, Check, FileSpreadsheet 
} from 'lucide-react';
import { cn, generateId } from '@/lib/utils';

interface LabOrder {
  id: string;
  orderId: string;
  patientName: string;
  patientId: string;
  testName: string;
  priority: 'Routine' | 'Urgent' | 'STAT';
  status: 'Pending Sample' | 'In-Progress' | 'Ready' | 'Released';
  orderDate: string;
  results: { param: string; value: number; unit: string; minRef: number; maxRef: number }[];
}

const DEFAULT_ORDERS: LabOrder[] = [
  {
    id: 'lab-1',
    orderId: 'LAB-52190',
    patientName: 'Amit Patel',
    patientId: 'AX-83101',
    testName: 'Complete Blood Count (CBC)',
    priority: 'Routine',
    status: 'Released',
    orderDate: '2026-06-01',
    results: [
      { param: 'Hemoglobin', value: 11.2, unit: 'g/dL', minRef: 13.5, maxRef: 17.5 },
      { param: 'White Blood Cells (WBC)', value: 8.5, unit: '10^3/uL', minRef: 4.0, maxRef: 11.0 },
      { param: 'Red Blood Cells (RBC)', value: 4.1, unit: '10^6/uL', minRef: 4.5, maxRef: 5.9 },
      { param: 'Platelets', value: 245, unit: '10^3/uL', minRef: 150, maxRef: 450 }
    ]
  },
  {
    id: 'lab-2',
    orderId: 'LAB-52191',
    patientName: 'Sunita Rao',
    patientId: 'AX-83103',
    testName: 'Thyroid Stimulating Hormone (TSH)',
    priority: 'Routine',
    status: 'Ready',
    orderDate: '2026-05-30',
    results: [
      { param: 'TSH (Thyrotropin)', value: 6.2, unit: 'uIU/mL', minRef: 0.4, maxRef: 4.5 },
      { param: 'Free Thyroxine (FT4)', value: 1.1, unit: 'ng/dL', minRef: 0.8, maxRef: 1.8 }
    ]
  },
  {
    id: 'lab-3',
    orderId: 'LAB-52192',
    patientName: 'Aisha Khan',
    patientId: 'AX-83104',
    testName: 'Lipid Profile Panel',
    priority: 'STAT',
    status: 'In-Progress',
    orderDate: '2026-06-01',
    results: []
  },
  {
    id: 'lab-4',
    orderId: 'LAB-52193',
    patientName: 'Rohan Sharma',
    patientId: 'AX-83102',
    testName: 'Renal Function Panel',
    priority: 'Urgent',
    status: 'Pending Sample',
    orderDate: '2026-06-01',
    results: []
  }
];

export function AnalyticsModule() {
  const [orders, setOrders] = useState<LabOrder[]>(DEFAULT_ORDERS);
  const [selectedOrderId, setSelectedOrderId] = useState<string>('lab-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | LabOrder['status']>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newOrder, setNewOrder] = useState({
    patientName: '',
    patientId: 'AX-',
    testName: 'Complete Blood Count (CBC)',
    priority: 'Routine' as LabOrder['priority'],
  });

  const selectedOrder = orders.find(o => o.id === selectedOrderId) || orders[0];

  const handleOrderTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrder.patientName) return;

    const orderNo = `LAB-${Math.floor(50000 + Math.random() * 49999)}`;

    const newOrderObj: LabOrder = {
      id: `lab-${generateId()}`,
      orderId: orderNo,
      patientName: newOrder.patientName,
      patientId: newOrder.patientId || `AX-${Math.floor(10000 + Math.random() * 90000)}`,
      testName: newOrder.testName,
      priority: newOrder.priority,
      status: 'Pending Sample',
      orderDate: new Date().toISOString().split('T')[0],
      results: []
    };

    setOrders([newOrderObj, ...orders]);
    setSelectedOrderId(newOrderObj.id);
    setIsModalOpen(false);
    // Reset Form
    setNewOrder({
      patientName: '',
      patientId: 'AX-',
      testName: 'Complete Blood Count (CBC)',
      priority: 'Routine',
    });
  };

  const handleStatusUpdate = (id: string, newStatus: LabOrder['status']) => {
    setOrders(orders.map(order => {
      if (order.id === id) {
        let results = order.results;
        // Inject mock values when going ready/released
        if (newStatus === 'Ready' && results.length === 0) {
          results = [
            { param: 'Serum Creatinine', value: 1.35, unit: 'mg/dL', minRef: 0.6, maxRef: 1.2 },
            { param: 'Blood Urea Nitrogen (BUN)', value: 24, unit: 'mg/dL', minRef: 7, maxRef: 20 },
            { param: 'eGFR', value: 58, unit: 'mL/min/1.73m2', minRef: 60, maxRef: 150 }
          ];
        }
        return { ...order, status: newStatus, results };
      }
      return order;
    }));
  };

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          o.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          o.testName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getPriorityBadge = (priority: LabOrder['priority']) => {
    switch (priority) {
      case 'Routine':
        return <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-gray-50 text-gray-500 border border-gray-100 font-mono">Routine</span>;
      case 'Urgent':
        return <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-amber-50 text-amber-600 border border-amber-100 font-mono">Urgent</span>;
      case 'STAT':
        return <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-red-50 text-red-600 border border-red-100 font-mono animate-pulse-slow">STAT</span>;
    }
  };

  const getStatusBadge = (status: LabOrder['status']) => {
    switch (status) {
      case 'Pending Sample':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-50 text-gray-500 border border-gray-100">Pending Sample</span>;
      case 'In-Progress':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-600 border border-blue-100 animate-pulse-slow">In Progress</span>;
      case 'Ready':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-600 border border-amber-100">Ready</span>;
      case 'Released':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100"><Check className="w-2.5 h-2.5 inline mr-0.5" />Released</span>;
    }
  };

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left Panel: Lab Orders list */}
      <div className="w-[420px] h-full border-r border-ws-border bg-ws-surface flex flex-col shrink-0">
        {/* Search Toolbar */}
        <div className="p-4 border-b border-ws-border space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5">
              <FlaskConical className="w-4.5 h-4.5 text-ws-accent-blue" />
              Labs & Diagnostics
            </h2>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-ws-accent-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Order Test</span>
            </button>
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-ws-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Order ID, Patient name, Test..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-ws-surface-secondary border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue/40"
            />
          </div>
        </div>

        {/* Tab Filters */}
        <div className="px-4 py-2 border-b border-ws-border bg-ws-surface-secondary/50 flex gap-1 overflow-x-auto scrollbar-none shrink-0">
          {(['All', 'Pending Sample', 'In-Progress', 'Ready', 'Released'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={cn(
                "px-2.5 py-1 rounded-md text-[10px] font-semibold transition-colors whitespace-nowrap",
                statusFilter === tab
                  ? "bg-ws-accent-blue-light text-ws-accent-blue font-bold"
                  : "text-ws-text-secondary hover:bg-ws-surface-secondary"
              )}
            >
              {tab === 'Pending Sample' ? 'Pending' : tab}
            </button>
          ))}
        </div>

        {/* Lab Orders list */}
        <div className="flex-1 overflow-y-auto divide-y divide-ws-border-light">
          {filteredOrders.map((order) => (
            <button
              key={order.id}
              onClick={() => setSelectedOrderId(order.id)}
              className={cn(
                "w-full text-left p-3.5 hover:bg-ws-sidebar-hover transition-colors flex items-center justify-between gap-3",
                selectedOrderId === order.id && "bg-ws-accent-blue-bg/40 border-l-2 border-l-ws-accent-blue"
              )}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-ws-text-primary truncate">{order.patientName}</span>
                  <span className="text-[10px] font-mono text-ws-text-muted">{order.orderId}</span>
                </div>
                <div className="text-[11px] text-ws-text-secondary mt-1 font-semibold truncate">{order.testName}</div>
                <div className="text-[10px] text-ws-text-muted font-mono mt-1">{order.orderDate}</div>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1.5">
                {getPriorityBadge(order.priority)}
                {getStatusBadge(order.status)}
              </div>
            </button>
          ))}

          {filteredOrders.length === 0 && (
            <div className="p-8 text-center text-ws-text-muted text-xs">No lab orders found matching filters</div>
          )}
        </div>
      </div>

      {/* Right panel: Lab Result details */}
      {selectedOrder && (
        <div className="flex-1 h-full bg-ws-bg p-5 overflow-y-auto space-y-5">
          {/* Summary Banner */}
          <div className="ws-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] text-ws-text-muted font-bold uppercase font-mono">DIAGNOSTIC REPORT SUMMARY</span>
                <h1 className="text-base font-bold text-ws-text-primary mt-1">{selectedOrder.testName}</h1>
                <p className="text-[11px] text-ws-text-muted mt-0.5">Patient: <strong className="text-ws-text-primary">{selectedOrder.patientName} ({selectedOrder.patientId})</strong></p>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1">
                {getStatusBadge(selectedOrder.status)}
                <span className="text-[10px] text-ws-text-muted font-mono mt-1">Ordered: {selectedOrder.orderDate}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-ws-border-light">
              <div>
                <span className="text-[10px] text-ws-text-muted uppercase">Ordering Physician</span>
                <div className="text-xs font-bold text-ws-text-primary mt-1">Dr. Priya Sharma</div>
              </div>
              <div>
                <span className="text-[10px] text-ws-text-muted uppercase">Lab Department</span>
                <div className="text-xs font-bold text-ws-text-primary mt-1">Clinical Pathology</div>
              </div>
              <div>
                <span className="text-[10px] text-ws-text-muted uppercase">Priority Triage</span>
                <div className="mt-1">{getPriorityBadge(selectedOrder.priority)}</div>
              </div>
            </div>
          </div>

          {/* Results Details */}
          <div className="grid grid-cols-3 gap-5">
            {/* Lab Values Table */}
            <div className="ws-card p-5 col-span-2 space-y-4">
              <div className="flex items-center justify-between border-b border-ws-border pb-3">
                <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-ws-accent-blue" />
                  Analytical Parameters
                </h3>
              </div>

              {selectedOrder.results.length > 0 ? (
                <div className="space-y-3">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="text-[10px] font-bold text-ws-text-muted uppercase border-b border-ws-border-light">
                        <th className="pb-2">Parameter</th>
                        <th className="pb-2 text-center">Observed Value</th>
                        <th className="pb-2">Reference Range</th>
                        <th className="pb-2 text-right">Indicator</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ws-border-light text-xs font-mono">
                      {selectedOrder.results.map((r, idx) => {
                        const isLow = r.value < r.minRef;
                        const isHigh = r.value > r.maxRef;
                        const isOutOfRange = isLow || isHigh;

                        return (
                          <tr key={idx} className={cn("hover:bg-ws-sidebar-hover/30", isOutOfRange && "bg-red-50/20")}>
                            <td className="py-2.5 font-semibold text-ws-text-primary">{r.param}</td>
                            <td className={cn(
                              "py-2.5 text-center font-bold", 
                              isOutOfRange ? "text-ws-accent-red" : "text-ws-text-primary"
                            )}>
                              {r.value} <span className="text-[10px] font-normal text-ws-text-muted">{r.unit}</span>
                            </td>
                            <td className="py-2.5 text-ws-text-secondary">{r.minRef} - {r.maxRef} {r.unit}</td>
                            <td className="py-2.5 text-right">
                              {isLow && <span className="inline-flex items-center gap-0.5 text-ws-accent-red font-bold text-[10px]"><ArrowDown className="w-3 h-3" /> Low</span>}
                              {isHigh && <span className="inline-flex items-center gap-0.5 text-ws-accent-red font-bold text-[10px]"><ArrowUp className="w-3 h-3" /> High</span>}
                              {!isOutOfRange && <span className="inline-flex items-center gap-0.5 text-ws-accent-green font-semibold text-[10px]"><CheckCircle2 className="w-3 h-3" /> Normal</span>}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div className="pt-2 text-[10px] text-ws-text-muted italic leading-relaxed">
                    * Out-of-range clinical metrics are automatically routed to critical alert stream.
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center text-ws-text-muted text-xs leading-normal">
                  <AlertTriangle className="w-8 h-8 text-ws-text-placeholder mx-auto mb-2" />
                  No results available yet. Current status: <strong className="text-ws-text-primary">{selectedOrder.status}</strong>.
                </div>
              )}
            </div>

            {/* Workflow Control Box */}
            <div className="ws-card p-5 h-fit space-y-4">
              <div className="border-b border-ws-border pb-3">
                <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider">Lab Workflow Status</h3>
              </div>

              <div className="space-y-2">
                {selectedOrder.status === 'Pending Sample' && (
                  <button
                    onClick={() => handleStatusUpdate(selectedOrder.id, 'In-Progress')}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5"
                  >
                    Collect Sample & Process
                  </button>
                )}

                {selectedOrder.status === 'In-Progress' && (
                  <button
                    onClick={() => handleStatusUpdate(selectedOrder.id, 'Ready')}
                    className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5"
                  >
                    Analyze & Generate Report
                  </button>
                )}

                {selectedOrder.status === 'Ready' && (
                  <button
                    onClick={() => handleStatusUpdate(selectedOrder.id, 'Released')}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5"
                  >
                    Approve & Release Report
                  </button>
                )}

                {selectedOrder.status === 'Released' && (
                  <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-100 text-xs leading-relaxed">
                    <div className="font-bold flex items-center gap-1 mb-1 text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" />
                      Report Released
                    </div>
                    Report published to blockchain and synced with patient's medical timeline.
                  </div>
                )}

                <button className="w-full py-1.5 border border-ws-border hover:bg-ws-surface-secondary rounded-lg text-xs font-semibold text-ws-text-secondary transition-colors flex items-center justify-center gap-1">
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  Export to Health-Key
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lab Order Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-dropdown border border-ws-border w-full max-w-[400px] overflow-hidden">
            <div className="px-5 py-4 border-b border-ws-border flex items-center justify-between bg-ws-surface-secondary/50">
              <h3 className="font-bold text-sm text-ws-text-primary">Order Laboratory Diagnostics</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md hover:bg-ws-surface-secondary text-ws-text-muted hover:text-ws-text-primary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleOrderTest} className="p-5 space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Patient Name *</label>
                <input
                  type="text"
                  required
                  value={newOrder.patientName}
                  onChange={(e) => setNewOrder({ ...newOrder, patientName: e.target.value })}
                  placeholder="Amit Patel"
                  className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Patient AxioID</label>
                  <input
                    type="text"
                    value={newOrder.patientId}
                    onChange={(e) => setNewOrder({ ...newOrder, patientId: e.target.value })}
                    placeholder="AX-83101"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Lab Test Panel</label>
                  <select
                    value={newOrder.testName}
                    onChange={(e) => setNewOrder({ ...newOrder, testName: e.target.value })}
                    className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                  >
                    <option value="Complete Blood Count (CBC)">Complete Blood Count (CBC)</option>
                    <option value="Thyroid Stimulating Hormone (TSH)">Thyroid Stimulating Hormone (TSH)</option>
                    <option value="Lipid Profile Panel">Lipid Profile Panel</option>
                    <option value="Renal Function Panel">Renal Function Panel</option>
                    <option value="Liver Function Panel (LFT)">Liver Function Panel (LFT)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Priority Triage</label>
                <select
                  value={newOrder.priority}
                  onChange={(e) => setNewOrder({ ...newOrder, priority: e.target.value as any })}
                  className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                >
                  <option value="Routine">Routine Panel</option>
                  <option value="Urgent">Urgent Processing</option>
                  <option value="STAT">STAT (Immediate emergency)</option>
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
                  Submit Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
