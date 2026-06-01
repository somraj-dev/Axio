import { useState } from 'react';
import { 
  Building2, Network, ShieldCheck, Wifi, Activity, ArrowRightLeft, 
  Bed, RefreshCw, Send, CheckCircle2, AlertCircle, Plus, X 
} from 'lucide-react';
import { cn, generateId } from '@/lib/utils';

interface FacilityNode {
  id: string;
  name: string;
  axioId: string;
  type: 'Hospital' | 'Clinic' | 'Lab' | 'Pharmacy';
  status: 'Active' | 'Standby' | 'Offline';
  latency: number;
  bedsAvailable: number;
  bedsTotal: number;
  activeReferrals: number;
}

const DEFAULT_FACILITIES: FacilityNode[] = [
  { id: 'f-1', name: 'Apollo Hospital Bangalore', axioId: 'AX-HSP-0001', type: 'Hospital', status: 'Active', latency: 12, bedsAvailable: 42, bedsTotal: 300, activeReferrals: 14 },
  { id: 'f-2', name: 'Fortis Hospital Noida', axioId: 'AX-HSP-0002', type: 'Hospital', status: 'Active', latency: 25, bedsAvailable: 18, bedsTotal: 250, activeReferrals: 8 },
  { id: 'f-3', name: 'AxioCare Clinic Indiranagar', axioId: 'AX-CLN-0105', type: 'Clinic', status: 'Active', latency: 45, bedsAvailable: 3, bedsTotal: 10, activeReferrals: 4 },
  { id: 'f-4', name: 'Dr. Lal PathLabs Bannerghatta', axioId: 'AX-LAB-0209', type: 'Lab', status: 'Active', latency: 18, bedsAvailable: 0, bedsTotal: 0, activeReferrals: 19 },
  { id: 'f-5', name: 'Apollo Pharmacy Koramangala', axioId: 'AX-PHM-0412', type: 'Pharmacy', status: 'Active', latency: 15, bedsAvailable: 0, bedsTotal: 0, activeReferrals: 0 },
  { id: 'f-6', name: 'Max Super Speciality Delhi', axioId: 'AX-HSP-0003', type: 'Hospital', status: 'Standby', latency: 85, bedsAvailable: 68, bedsTotal: 400, activeReferrals: 2 }
];

export function NetworkModule() {
  const [facilities, setFacilities] = useState<FacilityNode[]>(DEFAULT_FACILITIES);
  const [filterType, setFilterType] = useState<'All' | FacilityNode['type']>('All');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('f-1');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Ping log simulator state
  const [pingLog, setPingLog] = useState<string[]>(['[01 Jun 2026 14:10] Established connection to Apollo Hospital Bangalore. Latency 12ms.']);

  // Roster New Node Form
  const [newNode, setNewNode] = useState({
    name: '',
    type: 'Hospital' as FacilityNode['type'],
    bedsTotal: '100',
  });

  const selectedNode = facilities.find(f => f.id === selectedNodeId) || facilities[0];

  const handleLinkNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNode.name) return;

    const totalBeds = parseInt(newNode.bedsTotal) || 0;
    const axioId = `AX-${newNode.type === 'Hospital' ? 'HSP' : newNode.type === 'Clinic' ? 'CLN' : newNode.type === 'Lab' ? 'LAB' : 'PHM'}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newNodeObj: FacilityNode = {
      id: `f-${generateId()}`,
      name: newNode.name,
      axioId,
      type: newNode.type,
      status: 'Active',
      latency: Math.floor(10 + Math.random() * 80),
      bedsAvailable: Math.floor(totalBeds * 0.2),
      bedsTotal: totalBeds,
      activeReferrals: 0
    };

    setFacilities([...facilities, newNodeObj]);
    setSelectedNodeId(newNodeObj.id);
    setIsModalOpen(false);
    setPingLog(prev => [`[Just Now] Dynamic sync with ${newNode.name} successful. Handshake OK.`, ...prev]);
    // Reset Form
    setNewNode({
      name: '',
      type: 'Hospital',
      bedsTotal: '100',
    });
  };

  const handleTriggerPing = (node: FacilityNode) => {
    const freshLatency = Math.floor(8 + Math.random() * 90);
    setFacilities(facilities.map(f => 
      f.id === node.id ? { ...f, latency: freshLatency, status: 'Active' } : f
    ));
    setPingLog(prev => [`[Just Now] Pinged ${node.name} (${node.axioId}) -> ${freshLatency}ms. Status: Operational.`, ...prev]);
  };

  const filteredNodes = facilities.filter(f => {
    return filterType === 'All' || f.type === filterType;
  });

  const getStatusBadge = (status: FacilityNode['status']) => {
    switch (status) {
      case 'Active':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center gap-1"><Wifi className="w-3 h-3" />Active</span>;
      case 'Standby':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-600 border border-amber-100 flex items-center gap-1"><Wifi className="w-3 h-3" />Standby</span>;
      case 'Offline':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-50 text-red-600 border border-red-100 flex items-center gap-1"><Wifi className="w-3 h-3 text-red-400" />Offline</span>;
    }
  };

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left panel: Nodes grid */}
      <div className="flex-1 h-full bg-ws-bg p-5 overflow-y-auto flex flex-col space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-base font-bold text-ws-text-primary">Facilities Network Directory</h1>
            <p className="text-xs text-ws-text-muted mt-0.5">Real-time sync of node bandwidths, active referral load, and bed availabilities.</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-ws-accent-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Link Node</span>
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="flex gap-1 shrink-0">
          {(['All', 'Hospital', 'Clinic', 'Lab', 'Pharmacy'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={cn(
                "px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all",
                filterType === type
                  ? "bg-ws-accent-blue-light border-ws-accent-blue/20 text-ws-accent-blue font-bold shadow-sm"
                  : "bg-ws-surface border-ws-border text-ws-text-secondary hover:bg-ws-surface-secondary"
              )}
            >
              {type === 'All' ? 'All Nodes' : `${type}s`}
            </button>
          ))}
        </div>

        {/* Nodes Grid */}
        <div className="flex-1 grid grid-cols-2 gap-4">
          {filteredNodes.map((node) => (
            <div
              key={node.id}
              onClick={() => setSelectedNodeId(node.id)}
              className={cn(
                "ws-card p-4 hover:shadow-card-hover transition-all cursor-pointer flex flex-col justify-between border-2",
                selectedNodeId === node.id ? "border-ws-accent-blue" : "border-ws-border hover:border-ws-accent-blue/25"
              )}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xs text-ws-text-primary leading-tight">{node.name}</h3>
                    <span className="text-[10px] font-mono text-ws-text-muted mt-0.5 block">{node.axioId}</span>
                  </div>
                </div>
                {getStatusBadge(node.status)}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-ws-border-light text-center">
                <div>
                  <div className="text-[10px] text-ws-text-muted">Ping</div>
                  <div className="text-xs font-bold text-ws-text-primary mt-0.5 font-mono">{node.latency}ms</div>
                </div>
                <div>
                  <div className="text-[10px] text-ws-text-muted">Beds</div>
                  <div className="text-xs font-bold text-ws-text-primary mt-0.5 font-mono">
                    {node.bedsTotal > 0 ? `${node.bedsAvailable}/${node.bedsTotal}` : 'N/A'}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-ws-text-muted">Active Referrals</div>
                  <div className="text-xs font-bold text-ws-text-primary mt-0.5 font-mono">{node.activeReferrals}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel: Live actions & Ping trace log */}
      {selectedNode && (
        <div className="w-[360px] h-full border-l border-ws-border bg-ws-surface flex flex-col justify-between shrink-0">
          <div>
            {/* Header info */}
            <div className="p-4 border-b border-ws-border bg-ws-surface-secondary/40">
              <span className="text-[9px] font-bold text-ws-text-muted uppercase font-mono">SELECTED NODE OVERVIEW</span>
              <h2 className="font-bold text-sm text-ws-text-primary mt-1">{selectedNode.name}</h2>
              <div className="text-[11px] font-mono text-ws-text-secondary mt-1">{selectedNode.axioId}</div>
            </div>

            {/* Quick Actions console */}
            <div className="p-4 space-y-4">
              <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider">Inter-Facility Console</h3>
              
              <div className="space-y-2">
                <button
                  onClick={() => handleTriggerPing(selectedNode)}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg border border-ws-border hover:border-ws-accent-blue hover:bg-ws-surface-secondary transition-all text-xs font-semibold text-ws-text-primary group"
                >
                  <div className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 text-ws-text-muted group-hover:animate-spin" />
                    <span>Ping Connection</span>
                  </div>
                  <span className="text-[10px] font-mono text-ws-accent-blue font-bold">{selectedNode.latency}ms</span>
                </button>

                <button
                  onClick={() => {
                    setPingLog(prev => [`[Just Now] Triggered clinical history sync request to ${selectedNode.name}. Sync COMPLETE.`, ...prev]);
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg border border-ws-border hover:border-ws-accent-blue hover:bg-ws-surface-secondary transition-all text-xs font-semibold text-ws-text-primary group"
                >
                  <div className="flex items-center gap-2">
                    <ArrowRightLeft className="w-4 h-4 text-ws-text-muted group-hover:text-ws-accent-blue" />
                    <span>Sync Medical Records</span>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </button>

                {selectedNode.bedsTotal > 0 && (
                  <button
                    onClick={() => {
                      setPingLog(prev => [`[Just Now] Dispatched ICU Bed Reservation query to ${selectedNode.name}. Status: 1 Bed Hold.`, ...prev]);
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-lg border border-ws-border hover:border-ws-accent-blue hover:bg-ws-surface-secondary transition-all text-xs font-semibold text-ws-text-primary group"
                  >
                    <div className="flex items-center gap-2">
                      <Bed className="w-4 h-4 text-ws-text-muted group-hover:text-ws-accent-blue" />
                      <span>Request Urgent ICU Bed</span>
                    </div>
                    <span className="text-[10px] text-ws-text-muted font-bold font-mono">{selectedNode.bedsAvailable} Avail</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Trace diagnostics logs */}
          <div className="p-4 border-t border-ws-border bg-ws-surface-secondary/40 flex-1 flex flex-col justify-between overflow-hidden">
            <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-ws-accent-blue" />
              Node Diagnostic Log
            </h3>
            
            <div className="flex-1 overflow-y-auto bg-ws-text-primary text-emerald-400 font-mono text-[9px] p-3 rounded-lg space-y-2 leading-relaxed h-[180px]">
              {pingLog.map((log, idx) => (
                <div key={idx} className="border-b border-emerald-900/50 pb-1 last:border-0">{log}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Link Node Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-dropdown border border-ws-border w-full max-w-[400px] overflow-hidden">
            <div className="px-5 py-4 border-b border-ws-border flex items-center justify-between bg-ws-surface-secondary/50">
              <h3 className="font-bold text-sm text-ws-text-primary">Link External Network Node</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md hover:bg-ws-surface-secondary text-ws-text-muted hover:text-ws-text-primary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleLinkNode} className="p-5 space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Facility Node Name *</label>
                <input
                  type="text"
                  required
                  value={newNode.name}
                  onChange={(e) => setNewNode({ ...newNode, name: e.target.value })}
                  placeholder="e.g. Manipal Hospital Whitefield"
                  className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Node Type</label>
                  <select
                    value={newNode.type}
                    onChange={(e) => setNewNode({ ...newNode, type: e.target.value as any })}
                    className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                  >
                    <option value="Hospital">Hospital</option>
                    <option value="Clinic">Clinic</option>
                    <option value="Lab">Diagnostic Lab</option>
                    <option value="Pharmacy">Pharmacy</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Total Beds (Hsp/Cln)</label>
                  <input
                    type="number"
                    value={newNode.bedsTotal}
                    onChange={(e) => setNewNode({ ...newNode, bedsTotal: e.target.value })}
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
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
                  Link Node
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
