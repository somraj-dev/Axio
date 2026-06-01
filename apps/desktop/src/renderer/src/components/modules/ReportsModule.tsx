import { useState } from 'react';
import { FileText, Download, FileSpreadsheet, PlayCircle, CheckCircle2, RefreshCw, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReportTemplate {
  id: string;
  title: string;
  desc: string;
  type: 'Operations' | 'Finance' | 'Clinical';
  frequency: 'Daily' | 'Weekly' | 'Monthly';
}

const TEMPLATES: ReportTemplate[] = [
  { id: 't-1', title: 'Daily Command Center Summary', desc: 'Patient check-in speeds, ER intake volume, and facility referral summaries.', type: 'Operations', frequency: 'Daily' },
  { id: 't-2', title: 'Revenue Cycle Performance Ledger', desc: 'Gross billings, claim settlement rates, UPI/Card transaction splits, and AR days.', type: 'Finance', frequency: 'Weekly' },
  { id: 't-3', title: 'Labs & Pathology Analytical Metrics', desc: 'Lab order counts, out-of-range flag distributions, and TSH/ECG report turnaround times.', type: 'Clinical', frequency: 'Monthly' },
  { id: 't-4', title: 'Physician Workload & Chamber Allocations', desc: 'Consultation slot utilization and nurse shift rosters summaries.', type: 'Operations', frequency: 'Weekly' }
];

export function ReportsModule() {
  const [exportingId, setExportingId] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSimulateExport = (template: ReportTemplate) => {
    setExportingId(template.id);
    setSuccessMsg(null);

    setTimeout(() => {
      setExportingId(null);
      setSuccessMsg(`Successfully generated and downloaded: ${template.title.replace(/\s+/g, '_')}_2026.pdf`);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-ws-bg overflow-hidden p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-base font-bold text-ws-text-primary">Reports & Document Generation</h1>
          <p className="text-xs text-ws-text-muted mt-0.5">Generate, compile, and download formal operational summary logs and accounting ledgers.</p>
        </div>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-lg text-xs font-semibold flex items-center justify-between shrink-0 animate-fade-in">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg(null)} className="p-0.5 hover:bg-emerald-100 rounded">
            <X className="w-3.5 h-3.5 text-emerald-700" />
          </button>
        </div>
      )}

      {/* Grid listing templates */}
      <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-4 h-fit">
        {TEMPLATES.map((tpl) => {
          const isExporting = exportingId === tpl.id;

          return (
            <div key={tpl.id} className="ws-card p-5 bg-ws-surface flex flex-col justify-between hover:shadow-card-hover transition-all">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider font-mono",
                    tpl.type === 'Operations' && "bg-blue-50 text-blue-600 border border-blue-100",
                    tpl.type === 'Finance' && "bg-emerald-50 text-emerald-600 border border-emerald-100",
                    tpl.type === 'Clinical' && "bg-purple-50 text-purple-600 border border-purple-100"
                  )}>
                    {tpl.type}
                  </span>
                  <span className="text-[10px] text-ws-text-muted font-semibold">{tpl.frequency}</span>
                </div>
                <h3 className="font-bold text-xs text-ws-text-primary leading-tight">{tpl.title}</h3>
                <p className="text-[11px] text-ws-text-secondary leading-normal">{tpl.desc}</p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-ws-border-light mt-4">
                <button
                  disabled={isExporting}
                  onClick={() => handleSimulateExport(tpl)}
                  className="px-3.5 py-1.5 bg-ws-accent-blue hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-sm min-w-[110px]"
                >
                  {isExporting ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Compiling...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Export PDF</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
