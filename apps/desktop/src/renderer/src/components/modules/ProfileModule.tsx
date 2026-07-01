import { useState } from 'react';
import { 
  User, Shield, ShieldCheck, Key, Laptop, Tablet, History,
  Copy, Check, ToggleLeft, ToggleRight, Database, Server,
  Lock, RefreshCw, Cpu, CheckCircle2, ChevronRight, Activity,
  AlertTriangle, FileSpreadsheet, Fingerprint
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/stores/authStore';

export function ProfileModule() {
  const { user } = useAuthStore();
  const [copySuccess, setCopySuccess] = useState(false);
  
  // Administrative setting states
  const [highPrivilegeMode, setHighPrivilegeMode] = useState(true);
  const [encryptionCache, setEncryptionCache] = useState(true);
  const [lockTimeout, setLockTimeout] = useState('30m');
  const [mfaStatus, setMfaStatus] = useState(true);
  const [saveSettingsSuccess, setSaveSettingsSuccess] = useState(false);

  // Administrative Audit Log
  const [auditLogs, setAuditLogs] = useState([
    { time: '12:04:12', action: 'Whitelisted Gateway Node AP-HYD-01', type: 'network', status: 'success' },
    { time: '09:15:30', action: 'Approved license generation request (Max Healthcare)', type: 'license', status: 'success' },
    { time: 'Yesterday 18:44:02', action: 'Executed database schema push on local instance', type: 'database', status: 'success' },
    { time: 'Yesterday 14:12:15', action: 'Updated security policy whitelist for ECG telemetry data', type: 'security', status: 'success' },
    { time: '2 days ago', action: 'Rotated server master validation key', type: 'security', status: 'warning' }
  ]);

  const handleCopyKey = () => {
    const keyText = "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPqg+GjBuF1A2r9Zp3O5m+QvX9n5aY8hBv/e/6J1K/sD admin@axiovital.com";
    navigator.clipboard.writeText(keyText);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleSaveSettings = () => {
    setSaveSettingsSuccess(true);
    setTimeout(() => setSaveSettingsSuccess(false), 2000);
  };

  // Mock list of Super Admin permissions
  const permissions = [
    { code: 'root:system', label: 'Root System Control', desc: 'Full administration of application processes and local database.' },
    { code: 'decrypt:pii', label: 'PII Decryption', desc: 'Authorized to decrypt protected patient health identifiers.' },
    { code: 'admin:network', label: 'Network Operations', desc: 'Manage nodes, gateways, and whitelist policies.' },
    { code: 'license:generate', label: 'License Provisioning', desc: 'Create, validate, and revoke organization product licenses.' },
    { code: 'audit:logs', label: 'Security Audit access', desc: 'Access and export tamper-proof server transaction logs.' }
  ];

  return (
    <div className="h-full flex flex-col bg-ws-bg overflow-y-auto p-6 space-y-6">
      
      {/* Header Banner Section */}
      <div className="relative bg-white border border-ws-border rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/5 to-blue-500/5 rounded-full -mr-16 -mt-16 pointer-events-none" />
        
        {/* User Identity Details */}
        <div className="flex items-center gap-4.5 z-10">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white text-xl font-bold shadow-md shadow-indigo-200">
            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0) || 'SA'}
          </div>
          <div className="text-left space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-ws-text-primary leading-tight">
                {user?.displayName || 'Dr. Priya Sharma'}
              </h1>
              <span className="inline-flex items-center gap-1 text-[10px] text-indigo-700 font-semibold bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3 text-indigo-600" />
                Super Admin
              </span>
            </div>
            <p className="text-xs text-ws-text-muted">{user?.email || 'admin@axiovital.com'}</p>
            <div className="flex items-center gap-3 text-[10px] text-ws-text-muted pt-1">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Active Session Verified
              </span>
              <span>•</span>
              <span>Node Identity: AP-HYD-01</span>
            </div>
          </div>
        </div>

        {/* Security Summary Widgets */}
        <div className="flex gap-4 z-10 font-sans">
          <div className="bg-ws-surface-secondary/50 border border-ws-border rounded-lg p-3 text-center min-w-[100px]">
            <span className="text-[9px] text-ws-text-muted font-semibold uppercase block">Security Role</span>
            <span className="text-xs font-bold text-ws-text-primary mt-1 block">Root Owner</span>
          </div>
          <div className="bg-ws-surface-secondary/50 border border-ws-border rounded-lg p-3 text-center min-w-[100px]">
            <span className="text-[9px] text-ws-text-muted font-semibold uppercase block">MFA Verification</span>
            <span className="text-xs font-bold text-emerald-600 mt-1 block flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Enabled
            </span>
          </div>
          <div className="bg-ws-surface-secondary/50 border border-ws-border rounded-lg p-3 text-center min-w-[100px]">
            <span className="text-[9px] text-ws-text-muted font-semibold uppercase block">Compliance State</span>
            <span className="text-xs font-bold text-emerald-600 mt-1 block">100% HIPAA</span>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        
        {/* Left Side: General Profile and Action Settings (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Administrative Control Panel */}
          <div className="bg-white border border-ws-border rounded-xl p-5 space-y-5 shadow-sm">
            <div className="border-b border-ws-border pb-3 flex items-center justify-between">
              <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-4.5 h-4.5 text-ws-accent-blue" />
                Administrative Controls
              </h3>
              <button 
                onClick={handleSaveSettings}
                className="px-2.5 py-1 bg-ws-accent-blue text-white rounded text-[11px] font-semibold hover:bg-blue-700 transition-colors"
              >
                Save Controls
              </button>
            </div>

            {saveSettingsSuccess && (
              <div className="p-2 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded text-xs flex items-center gap-1.5 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Control preferences saved and written to secure workstation cache.
              </div>
            )}

            <div className="space-y-4">
              {/* High-Privilege Mode Toggle */}
              <div className="flex items-center justify-between p-3.5 rounded-lg bg-ws-surface-secondary/40 border border-ws-border-light">
                <div>
                  <div className="text-xs font-semibold text-ws-text-primary">Enable High-Privilege mode</div>
                  <div className="text-[10px] text-ws-text-muted mt-0.5">Allows execution of root terminal commands and direct prisma database writes.</div>
                </div>
                <button onClick={() => setHighPrivilegeMode(!highPrivilegeMode)} className="text-ws-text-secondary">
                  {highPrivilegeMode ? <ToggleRight className="w-9 h-9 text-ws-accent-blue" /> : <ToggleLeft className="w-9 h-9 text-ws-text-muted" />}
                </button>
              </div>

              {/* Cache PII toggles */}
              <div className="flex items-center justify-between p-3.5 rounded-lg bg-ws-surface-secondary/40 border border-ws-border-light">
                <div>
                  <div className="text-xs font-semibold text-ws-text-primary">Bypass Encryption Cache</div>
                  <div className="text-[10px] text-ws-text-muted mt-0.5">Force direct decryption of PII payloads without local token storage (highly secure).</div>
                </div>
                <button onClick={() => setEncryptionCache(!encryptionCache)} className="text-ws-text-secondary">
                  {encryptionCache ? <ToggleRight className="w-9 h-9 text-ws-accent-blue" /> : <ToggleLeft className="w-9 h-9 text-ws-text-muted" />}
                </button>
              </div>

              {/* MFA active toggle */}
              <div className="flex items-center justify-between p-3.5 rounded-lg bg-ws-surface-secondary/40 border border-ws-border-light">
                <div>
                  <div className="text-xs font-semibold text-ws-text-primary">Biometric / FIDO2 MFA Enforcement</div>
                  <div className="text-[10px] text-ws-text-muted mt-0.5">Request hardware security key approval for sensitive clinical exports.</div>
                </div>
                <button onClick={() => setMfaStatus(!mfaStatus)} className="text-ws-text-secondary">
                  {mfaStatus ? <ToggleRight className="w-9 h-9 text-ws-accent-blue" /> : <ToggleLeft className="w-9 h-9 text-ws-text-muted" />}
                </button>
              </div>

              {/* Session Inactivity Timeout */}
              <div className="flex items-center justify-between p-3.5 rounded-lg bg-ws-surface-secondary/40 border border-ws-border-light">
                <div>
                  <div className="text-xs font-semibold text-ws-text-primary">Workstation Lock Timeout</div>
                  <div className="text-[10px] text-ws-text-muted mt-0.5">Auto-lock environment workspace during inactivity.</div>
                </div>
                <select 
                  value={lockTimeout} 
                  onChange={(e) => setLockTimeout(e.target.value)}
                  className="bg-white border border-ws-border rounded text-xs px-2.5 py-1 text-ws-text-primary outline-none"
                >
                  <option value="15m">15 Minutes</option>
                  <option value="30m">30 Minutes</option>
                  <option value="1h">1 Hour</option>
                  <option value="never">Never Lock</option>
                </select>
              </div>
            </div>
          </div>

          {/* Role Access Permissions List */}
          <div className="bg-white border border-ws-border rounded-xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-2 border-b border-ws-border pb-3">
              <Fingerprint className="w-4.5 h-4.5 text-ws-accent-blue" />
              Active System Permissions
            </h3>

            <div className="space-y-3">
              {permissions.map((perm) => (
                <div key={perm.code} className="flex gap-3 items-start p-2.5 hover:bg-ws-sidebar-hover rounded-lg transition-colors">
                  <span className="px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-[#7c3aed] text-[9.5px] font-mono font-semibold rounded shrink-0">
                    {perm.code}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ws-text-primary">{perm.label}</div>
                    <div className="text-[10px] text-ws-text-muted mt-0.5 leading-relaxed">{perm.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Security, Sessions and Audit logs (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* SSH / Signature keys */}
          <div className="bg-white border border-ws-border rounded-xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-2 border-b border-ws-border pb-3">
              <Key className="w-4.5 h-4.5 text-ws-accent-blue" />
              Admin Access Signature
            </h3>
            
            <p className="text-[10.5px] text-ws-text-muted leading-relaxed">
              Use this cryptographically signed key for CLI authentication or local terminal SSH tunnel creation.
            </p>

            <div className="relative bg-ws-surface-secondary rounded-lg p-3 font-mono text-[9px] text-ws-text-secondary border border-ws-border-light select-all break-all pr-10">
              ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPqg+GjBuF1A2r9Zp3O5m+QvX9n5aY8hBv/e/6J1K/sD admin@axiovital.com
              <button 
                onClick={handleCopyKey}
                className="absolute top-2 right-2 p-1.5 rounded hover:bg-ws-border-light bg-white border border-ws-border text-ws-text-muted hover:text-ws-text-primary transition-all"
                title="Copy Signature Key"
              >
                {copySuccess ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Active Devices / Sessions */}
          <div className="bg-white border border-ws-border rounded-xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-2 border-b border-ws-border pb-3">
              <Laptop className="w-4.5 h-4.5 text-ws-accent-blue" />
              Active Sessions
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-2 rounded-lg hover:bg-ws-sidebar-hover transition-colors">
                <div className="flex items-center gap-3">
                  <Laptop className="w-4.5 h-4.5 text-ws-accent-blue shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-ws-text-primary">This Station (Windows)</div>
                    <div className="text-[9px] text-ws-text-muted mt-0.5">IP: 127.0.0.1 • Electron Client</div>
                  </div>
                </div>
                <span className="text-[9px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                  Active Now
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg hover:bg-ws-sidebar-hover transition-colors">
                <div className="flex items-center gap-3">
                  <Tablet className="w-4.5 h-4.5 text-ws-text-muted shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-ws-text-primary">Admin Tablet (iPad OS)</div>
                    <div className="text-[9px] text-ws-text-muted mt-0.5">IP: 10.0.1.42 • Axio Mobile</div>
                  </div>
                </div>
                <span className="text-[9px] font-medium text-ws-text-muted">
                  4 mins ago
                </span>
              </div>
            </div>
          </div>

          {/* Administrative Audit logs */}
          <div className="bg-white border border-ws-border rounded-xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-2 border-b border-ws-border pb-3">
              <History className="w-4.5 h-4.5 text-ws-accent-blue" />
              Recent Audit Log
            </h3>

            <div className="space-y-3 font-mono text-[9.5px]">
              {auditLogs.map((log, idx) => (
                <div key={idx} className="flex gap-2.5 items-start border-b border-ws-border-light pb-2 last:border-0 last:pb-0">
                  <span className="text-ws-text-muted shrink-0 font-sans">{log.time}</span>
                  <div className="flex-1 text-ws-text-secondary leading-normal">{log.action}</div>
                  <span className={cn(
                    "text-[8px] font-sans font-semibold px-1 rounded uppercase tracking-wide",
                    log.status === 'success' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                  )}>
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
