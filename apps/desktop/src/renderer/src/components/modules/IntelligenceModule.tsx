import { useState } from 'react';
import { Brain, Sparkles, AlertTriangle, ShieldCheck, Heart, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function IntelligenceModule() {
  const [activeTab, setActiveTab] = useState<'all' | 'alerts' | 'insights'>('all');

  const alerts = [
    { id: '1', title: 'Medication Interaction Detected', body: 'Insulin Glargine and Metformin dosage timing suggests optimization to avoid overnight hypoglycemic triggers.', priority: 'high', type: 'interaction' },
    { id: '2', title: 'Anomalous ECG Reading Flagged', body: 'Amit Patel (AX-83101) showed minor ST elevations in V1-V3. Triage recommend repeat scan in 2 hrs.', priority: 'urgent', type: 'clinical' },
  ];

  const insights = [
    { id: '3', title: 'Pediatric Bed Utilization Peak', body: 'Pediatric ward bed occupancies are currently at 88% capacity. Recommend load balancing non-emergency admissions.', priority: 'medium', type: 'operational' },
    { id: '4', title: 'Thyroid Medication Success Rate', body: 'Hypothyroidism patients on adjusted Thyronorm (75mcg) reported 14% faster TSH normalization times.', priority: 'low', type: 'stats' },
  ];

  const getPriorityBadge = (prio: string) => {
    switch (prio) {
      case 'low':
        return <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-gray-50 text-gray-500 border border-gray-100 uppercase">Low</span>;
      case 'medium':
        return <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-blue-50 text-blue-600 border border-blue-100 uppercase">Medium</span>;
      case 'high':
        return <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-600 border border-amber-100 uppercase animate-pulse-slow">High</span>;
      case 'urgent':
        return <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-red-50 text-red-600 border border-red-100 uppercase animate-pulse">Urgent</span>;
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'interaction':
        return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'clinical':
        return <Heart className="w-5 h-5 text-red-500" />;
      case 'operational':
        return <Info className="w-5 h-5 text-blue-500" />;
      default:
        return <Sparkles className="w-5 h-5 text-ws-accent-purple" />;
    }
  };

  const allItems = [...alerts, ...insights];
  const itemsToRender = activeTab === 'all' 
    ? allItems 
    : activeTab === 'alerts' ? alerts : insights;

  return (
    <div className="h-full flex flex-col bg-ws-bg overflow-hidden p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-base font-bold text-ws-text-primary">AxioIntelligence Deck</h1>
          <p className="text-xs text-ws-text-muted mt-0.5">Clinical diagnostic assists, operational forecasts, and real-time network patient flow recommendations.</p>
        </div>
        <div className="flex items-center gap-1.5 bg-ws-surface border border-ws-border rounded-lg p-0.5 shadow-sm">
          {(['all', 'alerts', 'insights'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-semibold transition-all",
                activeTab === tab
                  ? "bg-ws-accent-blue-light text-ws-accent-blue font-bold"
                  : "text-ws-text-secondary hover:bg-ws-surface-secondary"
              )}
            >
              {tab === 'all' ? 'All Feed' : tab === 'alerts' ? 'Critical Alerts' : 'Insights'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Insights list */}
      <div className="flex-1 flex gap-5 overflow-hidden">
        {/* Left Side Feed */}
        <div className="flex-1 ws-card bg-ws-surface overflow-y-auto p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-ws-border pb-3 shrink-0">
            <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5">
              <Brain className="w-4.5 h-4.5 text-ws-accent-purple" />
              Intelligence Feed Stream
            </h3>
            <span className="text-[10px] text-ws-text-muted font-mono">2 critical alerts flagged</span>
          </div>

          <div className="space-y-3.5">
            {itemsToRender.map((item) => (
              <div key={item.id} className="p-4 rounded-xl border border-ws-border hover:shadow-card-hover transition-all bg-ws-surface flex gap-3.5 items-start">
                <div className="w-10 h-10 rounded-lg bg-ws-surface-secondary border border-ws-border flex items-center justify-center shrink-0">
                  {getIcon(item.type)}
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-xs text-ws-text-primary">{item.title}</h4>
                    {getPriorityBadge(item.priority)}
                  </div>
                  <p className="text-[11px] text-ws-text-secondary leading-normal">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side summary */}
        <div className="w-[300px] shrink-0 space-y-4 flex flex-col">
          <div className="ws-card p-4 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 border-indigo-100 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-ws-accent-purple">
              <Sparkles className="w-4 h-4 animate-glow" />
              Clinical Copilot Status
            </div>
            <p className="text-[11px] text-ws-text-secondary leading-normal">
              AxioIntelligence Clinical model v3.4 is operational. Diagnostic diagnostic check sheets are updated against ICD-10 guidelines.
            </p>
            <div className="text-[9px] text-ws-text-muted font-mono border-t border-indigo-100/50 pt-2 flex items-center justify-between">
              <span>Model sync: 2 mins ago</span>
              <span>Health: 100%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
