import { useState } from 'react';
import { Calendar, Plus, MoreHorizontal, ChevronDown } from 'lucide-react';
import { KPICards } from './KPICards';
import { PatientFlow } from './PatientFlow';
import { AppointmentUtilization } from './AppointmentUtilization';
import { ScheduleSnapshot } from './ScheduleSnapshot';
import { LiveActivityFeed } from './LiveActivityFeed';
import { NetworkOverview } from './NetworkOverview';
import { PerformanceAnalytics } from './PerformanceAnalytics';
import { AxioIntelligence } from './AxioIntelligence';

export function Dashboard() {
  const [selectedDate] = useState(new Date());

  const formattedDate = selectedDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-5 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-ws-text-primary">Healthcare Command Center</h1>
            <p className="text-xs text-ws-text-muted mt-0.5">
              Real-time overview of operations, patients, and performance across your healthcare network.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 bg-ws-surface border border-ws-border rounded-lg hover:bg-ws-surface-secondary transition-colors">
              <Calendar className="w-3.5 h-3.5 text-ws-text-muted" />
              <span className="text-xs font-medium text-ws-text-primary">Today, {formattedDate.split(',').slice(1).join(',').trim()}</span>
              <ChevronDown className="w-3 h-3 text-ws-text-muted" />
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-ws-surface border border-ws-border rounded-lg hover:bg-ws-surface-secondary transition-colors">
              <Plus className="w-3.5 h-3.5 text-ws-text-muted" />
              <span className="text-xs font-medium text-ws-text-secondary">Add Widget</span>
            </button>
            <button className="p-2 rounded-lg hover:bg-ws-surface-secondary transition-colors">
              <MoreHorizontal className="w-4 h-4 text-ws-text-muted" />
            </button>
          </div>
        </div>

        {/* KPI Cards Row */}
        <KPICards />

        {/* Operations Snapshot + Live Activity Feed */}
        <div className="flex gap-5">
          {/* Operations Snapshot */}
          <div className="flex-1 min-w-0">
            <h2 className="section-header mb-3">Operations Snapshot</h2>
            <div className="grid grid-cols-3 gap-4">
              <PatientFlow />
              <AppointmentUtilization />
              <ScheduleSnapshot />
            </div>
          </div>

          {/* Live Activity Feed */}
          <div className="w-[280px] shrink-0">
            <LiveActivityFeed />
          </div>
        </div>

        {/* Bottom Row: Network + Performance + Intelligence */}
        <div className="grid grid-cols-3 gap-4">
          <NetworkOverview />
          <PerformanceAnalytics />
          <AxioIntelligence />
        </div>
      </div>
    </div>
  );
}
