import { useState } from 'react';
import { 
  ArrowRightLeft, Search, Plus, Filter, FileText, CheckCircle2, 
  Truck, ArrowUpRight, ArrowDownLeft, X, ChevronRight, AlertCircle 
} from 'lucide-react';
import { cn, generateId } from '@/lib/utils';

interface Referral {
  id: string;
  referralId: string;
  patientName: string;
  patientId: string;
  direction: 'Incoming' | 'Outgoing';
  sourceFacility: string;
  destFacility: string;
  specialty: string;
  referringDoctor: string;
  status: 'Pending' | 'Accepted' | 'In-Transit' | 'Completed' | 'Declined';
  notes: string;
  date: string;
  timeline: { title: string; time: string }[];
}

const DEFAULT_REFERRALS: Referral[] = [
  {
    id: 'ref-1',
    referralId: 'REF-8310',
    patientName: 'Karan Malhotra',
    patientId: 'AX-83109',
    direction: 'Incoming',
    sourceFacility: 'AxioCare Clinic Indiranagar',
    destFacility: 'Apollo Hospital Bangalore',
    specialty: 'Cardiology Critical',
    referringDoctor: 'Dr. Neha Sharma',
    status: 'In-Transit',
    notes: 'Patient presented with acute angina, ST elevations in V1-V3. Transferring immediately via ALS Ambulance.',
    date: '2026-06-01',
    timeline: [
      { title: 'Referral Initiated by Dr. Neha', time: '14:05 PM' },
      { title: 'Pre-auth Approved by Apollo Desk', time: '14:15 PM' },
      { title: 'ALS Ambulance Dispatched', time: '14:22 PM' },
    ]
  },
  {
    id: 'ref-2',
    referralId: 'REF-8311',
    patientName: 'Devendra Singh',
    patientId: 'AX-83105',
    direction: 'Outgoing',
    sourceFacility: 'Apollo Hospital Bangalore',
    destFacility: 'Fortis Hospital Noida',
    specialty: 'Nephrology Consult',
    referringDoctor: 'Dr. Priya Sharma',
    status: 'Pending',
    notes: 'Transfer request for specialty renal transplant evaluation.',
    date: '2026-06-01',
    timeline: [
      { title: 'Referral Created by Dr. Priya', time: '13:50 PM' },
    ]
  },
  {
    id: 'ref-3',
    referralId: 'REF-8312',
    patientName: 'Komal Vyas',
    patientId: 'AX-83106',
    direction: 'Incoming',
    sourceFacility: 'Max Super Speciality Delhi',
    destFacility: 'Apollo Hospital Bangalore',
    specialty: 'Pediatric Observation',
    referringDoctor: 'Dr. S. K. Roy',
    status: 'Completed',
    notes: 'Post-op observation for complex structural pediatric repair.',
    date: '2026-05-30',
    timeline: [
      { title: 'Referral Created', time: '2026-05-30' },
      { title: 'Accepted by Pediatric Ward', time: '2026-05-30' },
      { title: 'Patient Admitted (Ward C)', time: '2026-05-31' },
    ]
  }
];

export function ReferralsModule() {
  const [referrals, setReferrals] = useState<Referral[]>(DEFAULT_REFERRALS);
  const [selectedReferralId, setSelectedReferralId] = useState<string>('ref-1');
  const [directionFilter, setDirectionFilter] = useState<'All' | 'Incoming' | 'Outgoing'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newRef, setNewRef] = useState({
    patientName: '',
    patientId: 'AX-',
    destFacility: 'Fortis Hospital Noida',
    specialty: 'Cardiology',
    notes: '',
  });

  const selectedReferral = referrals.find(r => r.id === selectedReferralId) || referrals[0];

  const handleCreateReferral = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRef.patientName) return;

    const refNo = `REF-${Math.floor(1000 + Math.random() * 9000)}`;

    const newReferralObj: Referral = {
      id: `ref-${generateId()}`,
      referralId: refNo,
      patientName: newRef.patientName,
      patientId: newRef.patientId || `AX-${Math.floor(10000 + Math.random() * 90000)}`,
      direction: 'Outgoing',
      sourceFacility: 'Apollo Hospital Bangalore',
      destFacility: newRef.destFacility,
      specialty: newRef.specialty,
      referringDoctor: 'Dr. Priya Sharma',
      status: 'Pending',
      notes: newRef.notes || 'Routine transfer request.',
      date: new Date().toISOString().split('T')[0],
      timeline: [
        { title: 'Referral Request Dispatched', time: 'Just Now' }
      ]
    };

    setReferrals([newReferralObj, ...referrals]);
    setSelectedReferralId(newReferralObj.id);
    setIsModalOpen(false);
    // Reset Form
    setNewRef({
      patientName: '',
      patientId: 'AX-',
      destFacility: 'Fortis Hospital Noida',
      specialty: 'Cardiology',
      notes: '',
    });
  };

  const handleStatusUpdate = (id: string, newStatus: Referral['status']) => {
    setReferrals(referrals.map(r => {
      if (r.id === id) {
        const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        return { 
          ...r, 
          status: newStatus,
          timeline: [...r.timeline, { title: `Status changed to ${newStatus}`, time }]
        };
      }
      return r;
    }));
  };

  const filteredReferrals = referrals.filter(r => {
    const matchesSearch = r.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.referralId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDir = directionFilter === 'All' || r.direction === directionFilter;
    return matchesSearch && matchesDir;
  });

  const getStatusBadge = (status: Referral['status']) => {
    switch (status) {
      case 'Pending':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-50 text-gray-500 border border-gray-100">Pending</span>;
      case 'Accepted':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-600 border border-blue-100">Accepted</span>;
      case 'In-Transit':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-600 border border-amber-100 animate-pulse-slow"><Truck className="w-3 h-3 inline mr-0.5" />In Transit</span>;
      case 'Completed':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100"><CheckCircle2 className="w-3 h-3 inline mr-0.5 text-emerald-500" />Completed</span>;
      case 'Declined':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-50 text-red-600 border border-red-100">Declined</span>;
    }
  };

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left panel: referrals table */}
      <div className="w-[420px] h-full border-r border-ws-border bg-ws-surface flex flex-col shrink-0">
        {/* Search header */}
        <div className="p-4 border-b border-ws-border space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5">
              <ArrowRightLeft className="w-4.5 h-4.5 text-ws-accent-blue" />
              Referrals Hub
            </h2>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-ws-accent-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Request Referral</span>
            </button>
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-ws-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Referral ID, Patient, Specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-ws-surface-secondary border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue/40"
            />
          </div>
        </div>

        {/* Direction Filter Tabs */}
        <div className="px-4 py-2 border-b border-ws-border bg-ws-surface-secondary/50 flex gap-1 overflow-x-auto scrollbar-none shrink-0">
          {(['All', 'Incoming', 'Outgoing'] as const).map((dir) => (
            <button
              key={dir}
              onClick={() => setDirectionFilter(dir)}
              className={cn(
                "px-2.5 py-1 rounded-md text-[10px] font-semibold transition-colors",
                directionFilter === dir
                  ? "bg-ws-accent-blue-light text-ws-accent-blue font-bold"
                  : "text-ws-text-secondary hover:bg-ws-surface-secondary"
              )}
            >
              {dir === 'All' ? 'All Transf.' : dir}
            </button>
          ))}
        </div>

        {/* List of Referrals */}
        <div className="flex-1 overflow-y-auto divide-y divide-ws-border-light">
          {filteredReferrals.map((ref) => (
            <button
              key={ref.id}
              onClick={() => setSelectedReferralId(ref.id)}
              className={cn(
                "w-full text-left p-3.5 hover:bg-ws-sidebar-hover transition-colors flex items-center justify-between gap-3",
                selectedReferralId === ref.id && "bg-ws-accent-blue-bg/40 border-l-2 border-l-ws-accent-blue"
              )}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-ws-text-primary truncate">{ref.patientName}</span>
                  <span className="text-[10px] font-mono text-ws-text-muted">{ref.referralId}</span>
                </div>
                <div className="text-[11px] text-ws-text-secondary mt-1 flex items-center gap-1.5">
                  <span className="font-semibold text-ws-text-primary">{ref.specialty}</span>
                  <span className="text-ws-border">•</span>
                  <span className="font-mono">{ref.patientId}</span>
                </div>
                <div className="text-[10px] text-ws-text-muted mt-1 truncate flex items-center gap-1">
                  {ref.direction === 'Incoming' ? (
                    <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <ArrowUpRight className="w-3.5 h-3.5 text-ws-accent-blue" />
                  )}
                  <span>From: {ref.sourceFacility.split(' ')[0]}</span>
                </div>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1.5">
                {getStatusBadge(ref.status)}
                <span className="text-[9px] text-ws-text-muted font-mono">{ref.date}</span>
              </div>
            </button>
          ))}

          {filteredReferrals.length === 0 && (
            <div className="p-8 text-center text-ws-text-muted text-xs">No referral records matching filters</div>
          )}
        </div>
      </div>

      {/* Right panel: Timeline & details */}
      {selectedReferral && (
        <div className="flex-1 h-full bg-ws-bg p-5 overflow-y-auto space-y-5">
          {/* Detail card */}
          <div className="ws-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] text-ws-text-muted font-bold uppercase font-mono">CLINICAL OPERATIONS TRANSFER CASE</span>
                <h1 className="text-base font-bold text-ws-text-primary mt-1">{selectedReferral.patientName}</h1>
                <div className="text-[10px] font-mono text-ws-text-muted mt-0.5">Axio ID: {selectedReferral.patientId} | Ref: {selectedReferral.referralId}</div>
              </div>
              {getStatusBadge(selectedReferral.status)}
            </div>

            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-ws-border-light text-xs leading-relaxed">
              <div>
                <span className="text-[10px] text-ws-text-muted uppercase">Source Center</span>
                <div className="text-xs font-bold text-ws-text-primary mt-1">{selectedReferral.sourceFacility}</div>
              </div>
              <div>
                <span className="text-[10px] text-ws-text-muted uppercase">Destination Center</span>
                <div className="text-xs font-bold text-ws-text-primary mt-1">{selectedReferral.destFacility}</div>
              </div>
              <div>
                <span className="text-[10px] text-ws-text-muted uppercase">Target Specialty</span>
                <div className="text-xs font-semibold text-ws-accent-blue mt-1">{selectedReferral.specialty}</div>
              </div>
            </div>

            <div className="p-3.5 bg-ws-surface-secondary/40 rounded-lg border border-ws-border text-xs leading-normal">
              <span className="font-bold text-ws-text-primary block mb-1">Referral Doctor Notes:</span>
              <p className="text-ws-text-secondary">{selectedReferral.notes}</p>
              <div className="mt-2 text-[10px] text-ws-text-muted font-semibold">Initiated by: {selectedReferral.referringDoctor}</div>
            </div>
          </div>

          {/* Timeline & Actions */}
          <div className="grid grid-cols-3 gap-5">
            {/* Referral timeline */}
            <div className="ws-card p-5 col-span-2 space-y-4">
              <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5 border-b border-ws-border pb-3">
                <Truck className="w-4.5 h-4.5 text-ws-accent-blue" />
                Transit Timeline Logs
              </h3>

              <div className="relative pl-4 space-y-4 before:absolute before:left-1 before:top-2 before:bottom-2 before:w-0.5 before:bg-ws-border">
                {selectedReferral.timeline.map((step, idx) => (
                  <div key={idx} className="relative flex items-center justify-between gap-3 text-xs">
                    <span className="absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full bg-ws-accent-blue ring-4 ring-ws-surface" />
                    <span className="font-medium text-ws-text-primary">{step.title}</span>
                    <span className="font-mono text-[10px] text-ws-text-muted">{step.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions panel */}
            <div className="ws-card p-5 h-fit space-y-4">
              <div className="border-b border-ws-border pb-3">
                <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider">Triage Ops</h3>
              </div>

              <div className="space-y-2">
                {selectedReferral.status === 'Pending' && selectedReferral.direction === 'Incoming' && (
                  <>
                    <button
                      onClick={() => handleStatusUpdate(selectedReferral.id, 'Accepted')}
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm"
                    >
                      Accept Patient Transfer
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(selectedReferral.id, 'Declined')}
                      className="w-full py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-lg text-xs font-bold transition-colors"
                    >
                      Decline Request
                    </button>
                  </>
                )}

                {selectedReferral.status === 'Accepted' && (
                  <button
                    onClick={() => handleStatusUpdate(selectedReferral.id, 'In-Transit')}
                    className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <Truck className="w-4 h-4 animate-bounce" />
                    Dispatch ALS Ambulance
                  </button>
                )}

                {selectedReferral.status === 'In-Transit' && (
                  <button
                    onClick={() => handleStatusUpdate(selectedReferral.id, 'Completed')}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm"
                  >
                    Confirm Bed Admitted
                  </button>
                )}

                {selectedReferral.status === 'Completed' && (
                  <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-lg text-xs leading-normal">
                    <div className="font-bold flex items-center gap-1 mb-1 text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" />
                      Transfer Complete
                    </div>
                    Patient successfully admitted. Health records synchronized under local Axio instance.
                  </div>
                )}

                {selectedReferral.status === 'Pending' && selectedReferral.direction === 'Outgoing' && (
                  <div className="space-y-2">
                    <div className="p-3 bg-blue-50 text-blue-800 border border-blue-100 rounded-lg text-xs leading-normal">
                      <div className="font-bold flex items-center gap-1 mb-1 text-blue-700">
                        <AlertCircle className="w-4 h-4 animate-pulse-slow" />
                        Pending Destination Accept
                      </div>
                      Waiting for Fortis Hospital Noida clinical desk acceptance.
                    </div>
                    <button
                      onClick={() => handleStatusUpdate(selectedReferral.id, 'Accepted')}
                      className="w-full py-1.5 bg-ws-surface border border-ws-border hover:bg-ws-surface-secondary text-ws-text-primary rounded-lg text-xs font-semibold transition-colors"
                    >
                      Force Accept (Mock)
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Request Referral Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-dropdown border border-ws-border w-full max-w-[420px] overflow-hidden">
            <div className="px-5 py-4 border-b border-ws-border flex items-center justify-between bg-ws-surface-secondary/50">
              <h3 className="font-bold text-sm text-ws-text-primary">Clinical Referral Request</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md hover:bg-ws-surface-secondary text-ws-text-muted hover:text-ws-text-primary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateReferral} className="p-5 space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Patient Full Name *</label>
                <input
                  type="text"
                  required
                  value={newRef.patientName}
                  onChange={(e) => setNewRef({ ...newRef, patientName: e.target.value })}
                  placeholder="Karan Malhotra"
                  className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Patient AxioID</label>
                  <input
                    type="text"
                    value={newRef.patientId}
                    onChange={(e) => setNewRef({ ...newRef, patientId: e.target.value })}
                    placeholder="AX-83109"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Target Specialty</label>
                  <select
                    value={newRef.specialty}
                    onChange={(e) => setNewRef({ ...newRef, specialty: e.target.value })}
                    className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                  >
                    <option value="Cardiology Critical">Cardiology Critical</option>
                    <option value="Nephrology Consult">Nephrology Consult</option>
                    <option value="Pediatric Observation">Pediatric Observation</option>
                    <option value="Neurology Triage">Neurology Triage</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Destination Center</label>
                <select
                  value={newRef.destFacility}
                  onChange={(e) => setNewRef({ ...newRef, destFacility: e.target.value })}
                  className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                >
                  <option value="Fortis Hospital Noida">Fortis Hospital Noida</option>
                  <option value="Apollo Hospital Bangalore">Apollo Hospital Bangalore</option>
                  <option value="Max Super Speciality Delhi">Max Super Speciality Delhi</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Clinical Referral Notes</label>
                <textarea
                  value={newRef.notes}
                  onChange={(e) => setNewRef({ ...newRef, notes: e.target.value })}
                  placeholder="Details of symptoms, clinical readings, or transport requirements..."
                  className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue h-20 resize-none"
                />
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
                  Initiate Referral
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
