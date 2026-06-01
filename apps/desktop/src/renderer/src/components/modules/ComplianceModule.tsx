import { useState } from 'react';
import { Scale, Search, ShieldCheck, CheckCircle2, AlertTriangle, FileText, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ComplianceModule() {
  const [searchQuery, setSearchQuery] = useState('');

  const logs = [
    { time: '14:10:02', user: 'Dr. Priya Sharma', action: 'Records Synced', module: 'Patients', details: 'Synced records for Amit Patel (AX-83101)', status: 'Verified' },
    { time: '14:05:31', user: 'System Broker', action: 'Node Handshake', module: 'Network', details: 'Ping success to Apollo Bangalore node (12ms)', status: 'Verified' },
    { time: '13:58:12', user: 'Dr. Rahul Verma', action: 'Prescription Written', module: 'Pharmacy', details: 'Prescribed Paracetamol 650mg to Rohan Sharma', status: 'Verified' },
    { time: '13:42:01', user: 'Billing Operator', action: 'Claim Dispatched', module: 'Claims', details: 'Submitted claim CLM-98212 to Star Health', status: 'Pending Review' }
  ];

  const checklist = [
    { title: 'Data at rest AES-256 encrypted', status: true },
    { title: 'Triage logging audit trail verbose', status: true },
    { title: 'Direct patient consent files logged', status: true },
    { title: 'Inter-facility network tunnels SSL secure', status: true },
  ];

  return (
    <div className="h-full flex flex-col bg-ws-bg overflow-hidden p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-base font-bold text-ws-text-primary">HIPAA Compliance & Auditing</h1>
          <p className="text-xs text-ws-text-muted mt-0.5">Real-time tracking of workstation data accesses, ledger checks, and compliance compliance trails.</p>
        </div>
      </div>

      {/* Grid panels */}
      <div className="flex-1 flex gap-5 overflow-hidden">
        {/* Left Side: Audit Trails table */}
        <div className="flex-1 ws-card bg-ws-surface flex flex-col overflow-hidden">
          <div className="p-3.5 border-b border-ws-border bg-ws-surface-secondary/20 flex items-center justify-between shrink-0">
            <span className="text-xs font-bold text-ws-text-primary uppercase tracking-wider">System Audited Action Trail</span>
            <div className="relative w-64">
              <Search className="w-3.5 h-3.5 text-ws-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search audit trail logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1 bg-ws-surface-secondary border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue/40"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ws-border text-[10px] font-semibold text-ws-text-muted uppercase bg-ws-surface-secondary/40">
                  <th className="p-3 pl-4">Time</th>
                  <th className="p-3">User</th>
                  <th className="p-3">Action</th>
                  <th className="p-3">Module</th>
                  <th className="p-3">Diagnostics Details</th>
                  <th className="p-3 text-right pr-4">Trace</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ws-border-light text-xs font-mono">
                {logs.map((log, idx) => (
                  <tr key={idx} className="hover:bg-ws-sidebar-hover/40 transition-colors">
                    <td className="p-3 pl-4 text-ws-text-muted">{log.time}</td>
                    <td className="p-3 font-semibold text-ws-text-primary">{log.user}</td>
                    <td className="p-3 text-ws-accent-blue font-semibold">{log.action}</td>
                    <td className="p-3 text-ws-text-secondary">{log.module}</td>
                    <td className="p-3 text-ws-text-secondary truncate max-w-[200px]">{log.details}</td>
                    <td className="p-3 text-right pr-4">
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 font-sans">
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Compliance Checklist */}
        <div className="w-[320px] shrink-0 space-y-4 flex flex-col">
          <div className="ws-card p-4 space-y-3 bg-ws-surface">
            <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5 border-b border-ws-border pb-2.5">
              <ShieldCheck className="w-4.5 h-4.5 text-ws-accent-blue" />
              HIPAA Safeguards Checklist
            </h3>

            <div className="space-y-3">
              {checklist.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-ws-text-primary font-medium">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
