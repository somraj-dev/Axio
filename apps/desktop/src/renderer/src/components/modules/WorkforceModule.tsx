import { useState } from 'react';
import { 
  UsersRound, Search, Calendar, BellRing, Phone, ShieldCheck, 
  MapPin, Clock, ArrowRight, CheckCircle2, User, X 
} from 'lucide-react';
import { cn, generateId } from '@/lib/utils';

interface Staff {
  id: string;
  name: string;
  role: 'Physician' | 'Surgeon' | 'Nurse' | 'Lab Tech' | 'Pharmacist';
  dept: 'Cardiology' | 'General Surgery' | 'Pediatrics' | 'Diagnostics' | 'Pharmacy' | 'Emergency';
  status: 'On Duty' | 'On Call' | 'Off Duty';
  contact: string;
  shift: string;
  chamber: string;
}

const DEFAULT_STAFF: Staff[] = [
  { id: 'st-1', name: 'Dr. Priya Sharma', role: 'Physician', dept: 'Cardiology', status: 'On Duty', contact: 'Ext 1021', shift: 'Morning (08:00 - 16:00)', chamber: 'Consulting Room 1' },
  { id: 'st-2', name: 'Dr. Rahul Verma', role: 'Surgeon', dept: 'General Surgery', status: 'On Duty', contact: 'Ext 1022', shift: 'Morning (08:00 - 16:00)', chamber: 'Consulting Room 2' },
  { id: 'st-3', name: 'Dr. Neha Sharma', role: 'Physician', dept: 'Pediatrics', status: 'On Call', contact: 'Ext 1024', shift: 'On Call (24 hrs)', chamber: 'Tele-Suite A' },
  { id: 'st-4', name: 'Nurse Deepa Nair', role: 'Nurse', dept: 'Emergency', status: 'On Duty', contact: 'Ext 2041', shift: 'Night Shift (00:00 - 08:00)', chamber: 'Triage Desk' },
  { id: 'st-5', name: 'Tech Ramesh Kumar', role: 'Lab Tech', dept: 'Diagnostics', status: 'On Duty', contact: 'Ext 3051', shift: 'General (09:00 - 17:00)', chamber: 'Pathology Lab' }
];

export function WorkforceModule() {
  const [staffList, setStaffList] = useState<Staff[]>(DEFAULT_STAFF);
  const [deptFilter, setDeptFilter] = useState<'All' | Staff['dept']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStaffId, setSelectedStaffId] = useState<string>('st-1');

  // Pager alert log state
  const [pageAlerts, setPageAlerts] = useState<string[]>([]);

  const selectedStaff = staffList.find(s => s.id === selectedStaffId) || staffList[0];

  const handleStatusToggle = (id: string, newStatus: Staff['status']) => {
    setStaffList(staffList.map(s => 
      s.id === id ? { ...s, status: newStatus } : s
    ));
  };

  const handleTriggerPage = (staff: Staff) => {
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setPageAlerts(prev => [`[${timeStr}] 🔔 Paged ${staff.name} (${staff.role}) to ${staff.chamber}.`, ...prev]);
  };

  const filteredStaff = staffList.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = deptFilter === 'All' || s.dept === deptFilter;
    return matchesSearch && matchesDept;
  });

  const getStatusBadge = (status: Staff['status']) => {
    switch (status) {
      case 'On Duty':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">On Duty</span>;
      case 'On Call':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-600 border border-amber-100">On Call</span>;
      case 'Off Duty':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-50 text-gray-500 border border-gray-100">Off Duty</span>;
    }
  };

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left panel: Staff roster */}
      <div className="w-[420px] h-full border-r border-ws-border bg-ws-surface flex flex-col shrink-0">
        {/* Search header */}
        <div className="p-4 border-b border-ws-border space-y-3">
          <h2 className="text-sm font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5">
            <UsersRound className="w-4.5 h-4.5 text-ws-accent-blue" />
            Workforce Directory
          </h2>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-ws-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search staff by name, role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-ws-surface-secondary border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue/40"
            />
          </div>
        </div>

        {/* Department Filters */}
        <div className="px-4 py-2 border-b border-ws-border bg-ws-surface-secondary/50 flex gap-1 overflow-x-auto scrollbar-none shrink-0">
          {(['All', 'Cardiology', 'General Surgery', 'Pediatrics', 'Diagnostics', 'Pharmacy', 'Emergency'] as const).map((dept) => (
            <button
              key={dept}
              onClick={() => setDeptFilter(dept)}
              className={cn(
                "px-2.5 py-1 rounded-md text-[10px] font-semibold transition-colors whitespace-nowrap",
                deptFilter === dept
                  ? "bg-ws-accent-blue-light text-ws-accent-blue font-bold"
                  : "text-ws-text-secondary hover:bg-ws-surface-secondary"
              )}
            >
              {dept === 'All' ? 'All Depts' : dept}
            </button>
          ))}
        </div>

        {/* Staff listing */}
        <div className="flex-1 overflow-y-auto divide-y divide-ws-border-light">
          {filteredStaff.map((staff) => (
            <button
              key={staff.id}
              onClick={() => setSelectedStaffId(staff.id)}
              className={cn(
                "w-full text-left p-3.5 hover:bg-ws-sidebar-hover transition-colors flex items-center justify-between gap-3",
                selectedStaffId === staff.id && "bg-ws-accent-blue-bg/40 border-l-2 border-l-ws-accent-blue"
              )}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-ws-text-primary truncate">{staff.name}</span>
                  <span className="text-[9px] font-mono bg-ws-surface-secondary px-1.5 py-0.5 rounded border border-ws-border text-ws-text-muted">{staff.role}</span>
                </div>
                <div className="text-[11px] text-ws-text-secondary mt-1 flex items-center gap-1.5">
                  <span className="font-semibold">{staff.dept}</span>
                  <span className="text-ws-border">•</span>
                  <span className="font-mono text-ws-text-muted">{staff.chamber}</span>
                </div>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1.5">
                {getStatusBadge(staff.status)}
                <span className="text-[9px] text-ws-text-muted font-mono">{staff.contact}</span>
              </div>
            </button>
          ))}

          {filteredStaff.length === 0 && (
            <div className="p-8 text-center text-ws-text-muted text-xs">No medical staff found matching department</div>
          )}
        </div>
      </div>

      {/* Right panel: Shift schedule & Pager */}
      {selectedStaff && (
        <div className="flex-1 h-full bg-ws-bg p-5 overflow-y-auto space-y-5">
          {/* Staff detail card */}
          <div className="ws-card p-5 space-y-4 bg-ws-surface">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-indigo-700 text-base shadow-sm">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-base font-bold text-ws-text-primary leading-tight">{selectedStaff.name}</h1>
                  <span className="text-[10px] text-ws-text-muted font-mono mt-0.5 block">{selectedStaff.role} • {selectedStaff.dept}</span>
                </div>
              </div>
              {getStatusBadge(selectedStaff.status)}
            </div>

            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-ws-border-light text-xs font-mono leading-relaxed">
              <div>
                <span className="text-[10px] text-ws-text-muted uppercase font-sans">Active Shift</span>
                <div className="text-xs font-bold text-ws-text-primary mt-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-ws-accent-blue" />
                  {selectedStaff.shift}
                </div>
              </div>
              <div>
                <span className="text-[10px] text-ws-text-muted uppercase font-sans">Location / Chamber</span>
                <div className="text-xs font-bold text-ws-text-primary mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-ws-accent-red" />
                  {selectedStaff.chamber}
                </div>
              </div>
              <div>
                <span className="text-[10px] text-ws-text-muted uppercase font-sans">Internal Dial</span>
                <div className="text-xs font-bold text-ws-accent-blue mt-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  {selectedStaff.contact}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-5">
            {/* Shift Triage Manager */}
            <div className="ws-card p-5 col-span-2 space-y-4">
              <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5 border-b border-ws-border pb-3">
                <Calendar className="w-4.5 h-4.5 text-ws-accent-blue" />
                Roster Shift Duty Manager
              </h3>

              <div className="space-y-3">
                <span className="text-[10px] font-bold text-ws-text-secondary block">SET STATUS:</span>
                <div className="flex gap-2">
                  {(['On Duty', 'On Call', 'Off Duty'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusToggle(selectedStaff.id, st)}
                      className={cn(
                        "flex-1 py-2 border rounded-lg text-xs font-semibold transition-all",
                        selectedStaff.status === st
                          ? "bg-ws-accent-blue-light border-ws-accent-blue/20 text-ws-accent-blue font-bold shadow-sm"
                          : "bg-white border-ws-border text-ws-text-secondary hover:bg-ws-surface-secondary"
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <div className="pt-2 text-[10px] text-ws-text-muted leading-relaxed">
                  * Changing physician duty statuses automatically syncs with the Appointments routing module and main emergency paging dashboard.
                </div>
              </div>
            </div>

            {/* Paging system */}
            <div className="ws-card p-5 h-fit space-y-4 flex flex-col justify-between">
              <div>
                <div className="border-b border-ws-border pb-3">
                  <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider">Workforce Pager</h3>
                </div>

                <div className="space-y-3 pt-3">
                  <button
                    onClick={() => handleTriggerPage(selectedStaff)}
                    className="w-full py-2.5 bg-ws-accent-blue hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 group"
                  >
                    <BellRing className="w-4 h-4 group-hover:animate-bounce" />
                    Page Staff Member
                  </button>
                </div>
              </div>

              {pageAlerts.length > 0 && (
                <div className="pt-4 border-t border-ws-border mt-4">
                  <span className="text-[9px] font-bold text-ws-text-muted uppercase block mb-1">Dispatch logs</span>
                  <div className="max-h-[100px] overflow-y-auto bg-ws-text-primary text-emerald-400 font-mono text-[9px] p-2.5 rounded-lg space-y-1.5 leading-tight">
                    {pageAlerts.map((alert, idx) => (
                      <div key={idx}>{alert}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
