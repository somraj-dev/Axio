import { useState, useEffect } from 'react';
import { 
  Settings, ShieldAlert, Cpu, Database, Save, CheckCircle2, 
  Trash2, Download, AlertCircle, PlayCircle, ToggleLeft, ToggleRight 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function SettingsModule() {
  const [syncEnabled, setSyncEnabled] = useState(true);
  const [notifyAlerts, setNotifyAlerts] = useState(true);
  const [hardwareLogging, setHardwareLogging] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Diagnostic Logs state
  const [logs, setLogs] = useState<string[]>([
    `[INFO] 14:10:01 - AxioVital Station AP-HYD-01 bootstrap complete.`,
    `[INFO] 14:10:02 - Loaded database state. 4 patients, 5 appointments, 4 claims, 4 invoices.`,
    `[INFO] 14:10:03 - Established secure socket connection to Apollos Block Node. Sync OK.`,
    `[WARNING] 14:12:15 - Latency trace to Fortis Noida node exceeded 80ms (85ms observed).`,
    `[INFO] 14:14:02 - Cleaned up memory buffer. Active workspace initialized.`
  ]);

  const handleSaveSettings = () => {
    setSaveSuccess(true);
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs(prev => [`[INFO] ${timeStr} - Workstation configuration saved successfully.`, ...prev]);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleClearLogs = () => {
    setLogs([`[INFO] ${new Date().toLocaleTimeString('en-US')} - Diagnostic log console cleared by administrator.`]);
  };

  const handleTriggerSelfTest = () => {
    const timeStr = new Date().toLocaleTimeString('en-US');
    setLogs(prev => [
      `[INFO] ${timeStr} - Diagnostic Self-Test Complete: CPU Load 4.2%, RAM Free 1120MB, Database Handshake 100% SUCCESS.`,
      `[INFO] ${timeStr} - Testing connections to Apollo, Fortis, and Max nodes... Handshake: OK.`,
      `[INFO] ${timeStr} - Dispatching Workstation Self-Test...`,
      ...prev
    ]);
  };

  return (
    <div className="h-full flex flex-col bg-ws-bg overflow-hidden p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-base font-bold text-ws-text-primary">System Settings & Diagnostics</h1>
          <p className="text-xs text-ws-text-muted mt-0.5">Configure local workstation behaviors, check synchronization states, and review runtime logs.</p>
        </div>
        <button
          onClick={handleSaveSettings}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-ws-accent-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Changes</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Settings successfully saved and synchronized.
        </div>
      )}

      {/* Grid columns */}
      <div className="flex-1 flex gap-5 overflow-hidden">
        {/* Left Side: Settings forms */}
        <div className="flex-1 ws-card bg-ws-surface p-5 space-y-6 overflow-y-auto">
          {/* Workstation Configuration */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5 border-b border-ws-border pb-3">
              <Database className="w-4.5 h-4.5 text-ws-accent-blue" />
              Database & Sync Config
            </h3>

            <div className="space-y-3.5 text-xs text-ws-text-primary">
              <div className="flex items-center justify-between p-3 rounded-lg bg-ws-surface-secondary/40 border border-ws-border-light">
                <div>
                  <div className="font-semibold">Real-Time Blockchain Sync</div>
                  <div className="text-[10px] text-ws-text-muted mt-0.5">Propagate records immediately across linked Apollo Hospital nodes.</div>
                </div>
                <button onClick={() => setSyncEnabled(!syncEnabled)} className="text-ws-text-secondary hover:text-ws-text-primary">
                  {syncEnabled ? <ToggleRight className="w-9 h-9 text-ws-accent-blue" /> : <ToggleLeft className="w-9 h-9 text-ws-text-muted" />}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-ws-surface-secondary/40 border border-ws-border-light">
                <div>
                  <div className="font-semibold">Local Diagnostic Notifications</div>
                  <div className="text-[10px] text-ws-text-muted mt-0.5">Display push alerts for critical ECG anomalies or incoming referrals.</div>
                </div>
                <button onClick={() => setNotifyAlerts(!notifyAlerts)} className="text-ws-text-secondary hover:text-ws-text-primary">
                  {notifyAlerts ? <ToggleRight className="w-9 h-9 text-ws-accent-blue" /> : <ToggleLeft className="w-9 h-9 text-ws-text-muted" />}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-ws-surface-secondary/40 border border-ws-border-light">
                <div>
                  <div className="font-semibold">Verbose CPU & Hardware Logging</div>
                  <div className="text-[10px] text-ws-text-muted mt-0.5">Stream performance telemetry to local log console. (Increases disk use).</div>
                </div>
                <button onClick={() => setHardwareLogging(!hardwareLogging)} className="text-ws-text-secondary hover:text-ws-text-primary">
                  {hardwareLogging ? <ToggleRight className="w-9 h-9 text-ws-accent-blue" /> : <ToggleLeft className="w-9 h-9 text-ws-text-muted" />}
                </button>
              </div>
            </div>
          </div>

          {/* Local Hardware diagnostics */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5 border-b border-ws-border pb-3">
              <Cpu className="w-4.5 h-4.5 text-ws-accent-blue" />
              Local Workstation Hardware Status
            </h3>

            <div className="grid grid-cols-3 gap-4 text-center font-mono">
              <div className="p-3.5 rounded-lg bg-ws-surface-secondary/35 border border-ws-border-light">
                <span className="text-[9px] text-ws-text-muted font-sans font-semibold uppercase block">CPU Utilisation</span>
                <span className="text-sm font-bold text-ws-text-primary mt-1 block">4.2%</span>
                <span className="text-[9px] text-emerald-500 font-semibold font-sans mt-1 inline-block">Healthy load</span>
              </div>
              <div className="p-3.5 rounded-lg bg-ws-surface-secondary/35 border border-ws-border-light">
                <span className="text-[9px] text-ws-text-muted font-sans font-semibold uppercase block">Free RAM Allocation</span>
                <span className="text-sm font-bold text-ws-text-primary mt-1 block">1.12 GB</span>
                <span className="text-[9px] text-emerald-500 font-semibold font-sans mt-1 inline-block">Total capacity 4GB</span>
              </div>
              <div className="p-3.5 rounded-lg bg-ws-surface-secondary/35 border border-ws-border-light">
                <span className="text-[9px] text-ws-text-muted font-sans font-semibold uppercase block">Local Database size</span>
                <span className="text-sm font-bold text-ws-text-primary mt-1 block">82.4 KB</span>
                <span className="text-[9px] text-emerald-500 font-semibold font-sans mt-1 inline-block">Sync Complete</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Runtime Diagnostic Console */}
        <div className="w-[420px] shrink-0 ws-card bg-ws-surface flex flex-col justify-between overflow-hidden">
          {/* Console Header */}
          <div className="p-4 border-b border-ws-border bg-ws-surface-secondary/40 flex items-center justify-between shrink-0">
            <div>
              <span className="text-[9px] font-bold text-ws-text-muted uppercase font-mono">RUN-TIME CONSOLE TRACE</span>
              <h3 className="font-bold text-xs text-ws-text-primary mt-0.5">Diagnostics Log</h3>
            </div>
            <div className="flex gap-1.5">
              <button 
                onClick={handleTriggerSelfTest}
                className="p-1.5 rounded hover:bg-ws-surface text-ws-text-muted hover:text-ws-accent-blue transition-colors flex items-center gap-1"
                title="Trigger Diagnostics Self-Test"
              >
                <PlayCircle className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={handleClearLogs}
                className="p-1.5 rounded hover:bg-ws-surface text-ws-text-muted hover:text-ws-accent-red transition-colors"
                title="Clear Logs Console"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Console logs */}
          <div className="flex-1 overflow-y-auto bg-ws-text-primary text-emerald-400 font-mono text-[9px] p-4 space-y-2 leading-relaxed">
            {logs.map((log, idx) => {
              let logColor = 'text-emerald-400';
              if (log.includes('[WARNING]')) logColor = 'text-amber-300';
              if (log.includes('[ERROR]')) logColor = 'text-red-400';
              return (
                <div key={idx} className={cn("border-b border-emerald-950/60 pb-1 last:border-0", logColor)}>
                  {log}
                </div>
              );
            })}
          </div>

          {/* Console Footer */}
          <div className="p-3 bg-ws-surface-secondary/40 border-t border-ws-border text-[9px] text-ws-text-muted font-mono flex items-center justify-between">
            <span>Gateway: AP-HYD-01</span>
            <span>Sync Node Status: operational</span>
          </div>
        </div>
      </div>
    </div>
  );
}
