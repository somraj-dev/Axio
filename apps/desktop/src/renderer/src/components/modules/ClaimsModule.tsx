import { useState } from 'react';
import { 
  FileCheck, Shield, DollarSign, Search, Plus, ExternalLink, 
  ChevronRight, CheckCircle2, AlertCircle, HelpCircle, X, Check, Eye
} from 'lucide-react';
import { cn, generateId, formatCurrency } from '@/lib/utils';

interface Claim {
  id: string;
  claimId: string;
  patientName: string;
  patientId: string;
  insurerName: string;
  amount: number;
  treatment: string;
  icd10: string;
  status: 'Draft' | 'Submitted' | 'Under Review' | 'Approved' | 'Rejected';
  submittedDate: string;
  breakdown: { item: string; cost: number }[];
}

const DEFAULT_CLAIMS: Claim[] = [
  {
    id: 'cl-1',
    claimId: 'CLM-98210',
    patientName: 'Amit Patel',
    patientId: 'AX-83101',
    insurerName: 'Max Bupa Health',
    amount: 24560,
    treatment: 'Cardiology Observation & ECG Diagnostics',
    icd10: 'I25.10 (CAD)',
    status: 'Approved',
    submittedDate: '2026-06-01',
    breakdown: [
      { item: 'Cardiology Consultation Fee', cost: 1500 },
      { item: 'ECG Electrocardiogram test', cost: 1200 },
      { item: 'Ward Bed Charge (Semi-Private)', cost: 18000 },
      { item: 'Nursing and Consumables charges', cost: 3860 }
    ]
  },
  {
    id: 'cl-2',
    claimId: 'CLM-98211',
    patientName: 'Rohan Sharma',
    patientId: 'AX-83102',
    insurerName: 'HDFC Ergo General',
    amount: 18200,
    treatment: 'Laparoscopic Appendectomy Daycare',
    icd10: 'K35.80 (Appendicitis)',
    status: 'Under Review',
    submittedDate: '2026-05-31',
    breakdown: [
      { item: 'Surgical Daycare ward slot', cost: 8000 },
      { item: 'Anesthesia and Theater consumables', cost: 6500 },
      { item: 'General Surgical consult & follow-up', cost: 3700 }
    ]
  },
  {
    id: 'cl-3',
    claimId: 'CLM-98212',
    patientName: 'Aisha Khan',
    patientId: 'AX-83104',
    insurerName: 'Star Health Insurance',
    amount: 8750,
    treatment: 'Acute Fever Triage & Rehydration IV',
    icd10: 'R50.9 (Fever, unspecified)',
    status: 'Submitted',
    submittedDate: '2026-06-01',
    breakdown: [
      { item: 'ER Bed Triage Charge', cost: 2500 },
      { item: 'IV Fluids & IV Administration kit', cost: 3250 },
      { item: 'Diagnostics: Blood Profile panel', cost: 3000 }
    ]
  },
  {
    id: 'cl-4',
    claimId: 'CLM-98213',
    patientName: 'Sunita Rao',
    patientId: 'AX-83103',
    insurerName: 'Max Bupa Health',
    amount: 5400,
    treatment: 'Endocrinology Consultation & TSH lab',
    icd10: 'E03.9 (Hypothyroidism)',
    status: 'Draft',
    submittedDate: '2026-05-30',
    breakdown: [
      { item: 'Endocrinology Consultation fee', cost: 2000 },
      { item: 'TSH Blood Test Profile', cost: 3400 }
    ]
  }
];

export function ClaimsModule() {
  const [claims, setClaims] = useState<Claim[]>(DEFAULT_CLAIMS);
  const [selectedClaimId, setSelectedClaimId] = useState<string>('cl-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | Claim['status']>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newClaim, setNewClaim] = useState({
    patientName: '',
    patientId: 'AX-',
    insurerName: 'Max Bupa Health',
    treatment: 'Consultation & Diagnostics',
    icd10: 'I25.10',
    item1: 'Consultation Fee',
    cost1: '1500',
    item2: 'Diagnostic Lab Test',
    cost2: '2000',
  });

  const selectedClaim = claims.find(c => c.id === selectedClaimId) || claims[0];

  const handleFileClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClaim.patientName) return;

    const claimAmt = (parseInt(newClaim.cost1) || 0) + (parseInt(newClaim.cost2) || 0);

    const newClaimObj: Claim = {
      id: `cl-${generateId()}`,
      claimId: `CLM-${Math.floor(10000 + Math.random() * 90000)}`,
      patientName: newClaim.patientName,
      patientId: newClaim.patientId || `AX-${Math.floor(10000 + Math.random() * 90000)}`,
      insurerName: newClaim.insurerName,
      amount: claimAmt,
      treatment: newClaim.treatment,
      icd10: newClaim.icd10,
      status: 'Submitted',
      submittedDate: new Date().toISOString().split('T')[0],
      breakdown: [
        { item: newClaim.item1, cost: parseInt(newClaim.cost1) || 0 },
        { item: newClaim.item2, cost: parseInt(newClaim.cost2) || 0 }
      ]
    };

    setClaims([newClaimObj, ...claims]);
    setSelectedClaimId(newClaimObj.id);
    setIsModalOpen(false);
    // Reset form
    setNewClaim({
      patientName: '',
      patientId: 'AX-',
      insurerName: 'Max Bupa Health',
      treatment: 'Consultation & Diagnostics',
      icd10: 'I25.10',
      item1: 'Consultation Fee',
      cost1: '1500',
      item2: 'Diagnostic Lab Test',
      cost2: '2000',
    });
  };

  const handleStatusUpdate = (id: string, newStatus: Claim['status']) => {
    setClaims(claims.map(c => 
      c.id === id ? { ...c, status: newStatus } : c
    ));
  };

  const filteredClaims = claims.filter(c => {
    const matchesSearch = c.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.claimId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.patientId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Claim['status']) => {
    switch (status) {
      case 'Draft':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-50 text-gray-500 border border-gray-100">Draft</span>;
      case 'Submitted':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-600 border border-blue-100">Submitted</span>;
      case 'Under Review':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-600 border border-amber-100 animate-pulse-slow">Under Review</span>;
      case 'Approved':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100"><Check className="w-2.5 h-2.5 inline mr-0.5" />Approved</span>;
      case 'Rejected':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-50 text-red-600 border border-red-100">Rejected</span>;
    }
  };

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left panel: Claims list */}
      <div className="w-[420px] h-full border-r border-ws-border bg-ws-surface flex flex-col shrink-0">
        {/* Search Header */}
        <div className="p-4 border-b border-ws-border space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5">
              <Shield className="w-4.5 h-4.5 text-ws-accent-blue" />
              Claims & Insurance
            </h2>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-ws-accent-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>File Claim</span>
            </button>
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-ws-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Claim ID, Patient or AxioID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-ws-surface-secondary border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue/40"
            />
          </div>
        </div>

        {/* Tab Filters */}
        <div className="px-4 py-2 border-b border-ws-border bg-ws-surface-secondary/50 flex gap-1 overflow-x-auto scrollbar-none shrink-0">
          {(['All', 'Draft', 'Submitted', 'Under Review', 'Approved', 'Rejected'] as const).map((tab) => (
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
              {tab}
            </button>
          ))}
        </div>

        {/* Claims Table List */}
        <div className="flex-1 overflow-y-auto divide-y divide-ws-border-light">
          {filteredClaims.map((claim) => (
            <button
              key={claim.id}
              onClick={() => setSelectedClaimId(claim.id)}
              className={cn(
                "w-full text-left p-3.5 hover:bg-ws-sidebar-hover transition-colors flex items-center justify-between gap-3",
                selectedClaimId === claim.id && "bg-ws-accent-blue-bg/40 border-l-2 border-l-ws-accent-blue"
              )}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-ws-text-primary truncate">{claim.patientName}</span>
                  <span className="text-[10px] font-mono text-ws-text-muted">{claim.claimId}</span>
                </div>
                <div className="text-[11px] text-ws-text-secondary mt-1 flex items-center gap-1.5">
                  <span className="font-medium text-ws-text-primary">{claim.insurerName}</span>
                  <span className="text-ws-border">•</span>
                  <span className="font-mono">{claim.patientId}</span>
                </div>
                <div className="text-[10px] text-ws-text-muted mt-1 truncate">{claim.treatment}</div>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1.5">
                <div className="text-xs font-bold text-ws-text-primary font-mono">{formatCurrency(claim.amount)}</div>
                {getStatusBadge(claim.status)}
              </div>
            </button>
          ))}

          {filteredClaims.length === 0 && (
            <div className="p-8 text-center text-ws-text-muted text-xs">No claims matching selected filters</div>
          )}
        </div>
      </div>

      {/* Right panel: Claim details */}
      {selectedClaim && (
        <div className="flex-1 h-full bg-ws-bg p-5 overflow-y-auto space-y-5">
          {/* Summary Card */}
          <div className="ws-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] text-ws-text-muted font-bold uppercase font-mono">INSURANCE TRANSACTION DETAILS</span>
                <h1 className="text-base font-bold text-ws-text-primary mt-1">{selectedClaim.patientName} ({selectedClaim.patientId})</h1>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-ws-text-muted uppercase font-semibold">Total Claimed Value</div>
                <div className="text-base font-bold text-ws-accent-blue font-mono mt-0.5">{formatCurrency(selectedClaim.amount)}</div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 pt-3 border-t border-ws-border-light">
              <div>
                <div className="text-[10px] text-ws-text-muted uppercase">Claim Status</div>
                <div className="mt-1">{getStatusBadge(selectedClaim.status)}</div>
              </div>
              <div>
                <div className="text-[10px] text-ws-text-muted uppercase">Insurer Provider</div>
                <div className="text-xs font-bold text-ws-text-primary mt-1.5">{selectedClaim.insurerName}</div>
              </div>
              <div>
                <div className="text-[10px] text-ws-text-muted uppercase">ICD-10 Code</div>
                <div className="text-xs font-semibold text-ws-accent-red font-mono mt-1.5">{selectedClaim.icd10}</div>
              </div>
              <div>
                <div className="text-[10px] text-ws-text-muted uppercase">Submitted Date</div>
                <div className="text-xs font-semibold text-ws-text-primary font-mono mt-1.5">{selectedClaim.submittedDate}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-5">
            {/* Billing breakdown */}
            <div className="ws-card p-5 col-span-2 space-y-4">
              <div className="flex items-center justify-between border-b border-ws-border pb-3">
                <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-ws-accent-blue" />
                  Itemized Billing Breakdown
                </h3>
              </div>
              
              <div className="space-y-2">
                {selectedClaim.breakdown.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2 border-b border-ws-border-light text-xs font-mono">
                    <span className="text-ws-text-secondary">{item.item}</span>
                    <span className="font-semibold text-ws-text-primary">{formatCurrency(item.cost)}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-3 text-xs font-bold font-mono">
                  <span className="text-ws-text-primary">Total Claim Value</span>
                  <span className="text-ws-accent-blue">{formatCurrency(selectedClaim.amount)}</span>
                </div>
              </div>
            </div>

            {/* Insurance Actions Panel */}
            <div className="ws-card p-5 h-fit space-y-4">
              <div className="border-b border-ws-border pb-3">
                <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider">Triage Actions</h3>
              </div>
              
              <div className="space-y-2">
                {selectedClaim.status === 'Submitted' && (
                  <>
                    <button 
                      onClick={() => handleStatusUpdate(selectedClaim.id, 'Approved')}
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Approve Pre-auth
                    </button>
                    <button 
                      onClick={() => handleStatusUpdate(selectedClaim.id, 'Rejected')}
                      className="w-full py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <AlertCircle className="w-4 h-4" />
                      Reject Claim
                    </button>
                  </>
                )}

                {selectedClaim.status === 'Draft' && (
                  <button 
                    onClick={() => handleStatusUpdate(selectedClaim.id, 'Submitted')}
                    className="w-full py-2 bg-ws-accent-blue hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Submit to Insurer
                  </button>
                )}

                {selectedClaim.status === 'Approved' && (
                  <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-100 text-xs leading-relaxed">
                    <div className="font-bold flex items-center gap-1 mb-1 text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" />
                      Pre-auth Sanctioned
                    </div>
                    This claim request has been validated and approved. Funds will clear automatically on billing finalization.
                  </div>
                )}

                {selectedClaim.status === 'Under Review' && (
                  <div className="space-y-2">
                    <div className="p-3 bg-amber-50 text-amber-800 rounded-lg border border-amber-100 text-xs leading-relaxed">
                      <div className="font-bold flex items-center gap-1 mb-1 text-amber-700">
                        <AlertCircle className="w-4 h-4 animate-pulse-slow" />
                        Under Adjuster Review
                      </div>
                      Adjuster is reviewing diagnostic codes. Responding latency averages 15 mins.
                    </div>
                    <button 
                      onClick={() => handleStatusUpdate(selectedClaim.id, 'Approved')}
                      className="w-full py-1.5 bg-ws-surface border border-ws-border hover:bg-ws-surface-secondary text-ws-text-primary rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      Force Approve (Mock)
                    </button>
                  </div>
                )}

                <button className="w-full py-1.5 border border-ws-border hover:bg-ws-surface-secondary rounded-lg text-xs font-semibold text-ws-text-secondary transition-colors flex items-center justify-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  View Plan Coverages
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* File Claim Wizard Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-dropdown border border-ws-border w-full max-w-[500px] overflow-hidden">
            <div className="px-5 py-4 border-b border-ws-border flex items-center justify-between bg-ws-surface-secondary/50">
              <h3 className="font-bold text-sm text-ws-text-primary">File Insurance Pre-auth Claim</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md hover:bg-ws-surface-secondary text-ws-text-muted hover:text-ws-text-primary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleFileClaim} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Patient Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newClaim.patientName}
                    onChange={(e) => setNewClaim({ ...newClaim, patientName: e.target.value })}
                    placeholder="Amit Patel"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Patient AxioID *</label>
                  <input
                    type="text"
                    required
                    value={newClaim.patientId}
                    onChange={(e) => setNewClaim({ ...newClaim, patientId: e.target.value })}
                    placeholder="AX-83101"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Insurer Partner</label>
                  <select
                    value={newClaim.insurerName}
                    onChange={(e) => setNewClaim({ ...newClaim, insurerName: e.target.value })}
                    className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                  >
                    <option value="Max Bupa Health">Max Bupa Health</option>
                    <option value="HDFC Ergo General">HDFC Ergo General</option>
                    <option value="Star Health Insurance">Star Health Insurance</option>
                    <option value="Niva Bupa Health">Niva Bupa Health</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">ICD-10 Diagnostic Code</label>
                  <input
                    type="text"
                    value={newClaim.icd10}
                    onChange={(e) => setNewClaim({ ...newClaim, icd10: e.target.value })}
                    placeholder="e.g. I25.10"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Clinical Diagnosis / Treatment Description</label>
                <input
                  type="text"
                  value={newClaim.treatment}
                  onChange={(e) => setNewClaim({ ...newClaim, treatment: e.target.value })}
                  placeholder="Cardiac observation and diagnostics"
                  className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                />
              </div>

              {/* Billing items */}
              <div className="space-y-2 border-t border-ws-border-light pt-3">
                <span className="text-[10px] font-bold text-ws-text-secondary block">ITEMIZED CHARGES (Up to 2 items)</span>
                <div className="grid grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={newClaim.item1}
                    onChange={(e) => setNewClaim({ ...newClaim, item1: e.target.value })}
                    placeholder="Item 1 description"
                    className="col-span-2 px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                  <input
                    type="number"
                    value={newClaim.cost1}
                    onChange={(e) => setNewClaim({ ...newClaim, cost1: e.target.value })}
                    placeholder="Cost (INR)"
                    className="px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={newClaim.item2}
                    onChange={(e) => setNewClaim({ ...newClaim, item2: e.target.value })}
                    placeholder="Item 2 description"
                    className="col-span-2 px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                  <input
                    type="number"
                    value={newClaim.cost2}
                    onChange={(e) => setNewClaim({ ...newClaim, cost2: e.target.value })}
                    placeholder="Cost (INR)"
                    className="px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
                  />
                </div>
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
                  File Claim
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
