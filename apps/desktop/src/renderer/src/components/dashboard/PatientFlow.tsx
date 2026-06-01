import { cn } from '@/lib/utils';
import { TrendingUp } from 'lucide-react';

interface FlowItem {
  label: string;
  value: number;
  color: string;
  dotColor: string;
}

const FLOW_DATA: FlowItem[] = [
  { label: 'Registered', value: 2543, color: 'bg-blue-500', dotColor: 'bg-blue-500' },
  { label: 'Waiting', value: 612, color: 'bg-amber-400', dotColor: 'bg-amber-400' },
  { label: 'In Consultation', value: 428, color: 'bg-emerald-500', dotColor: 'bg-emerald-500' },
  { label: 'Diagnostics', value: 256, color: 'bg-purple-500', dotColor: 'bg-purple-500' },
  { label: 'Treatment', value: 189, color: 'bg-cyan-500', dotColor: 'bg-cyan-500' },
  { label: 'Discharged', value: 1842, color: 'bg-indigo-500', dotColor: 'bg-indigo-500' },
];

const MAX_VALUE = Math.max(...FLOW_DATA.map((d) => d.value));

export function PatientFlow() {
  return (
    <div className="ws-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[13px] font-semibold text-ws-text-primary">
          Patient Flow <span className="text-ws-text-muted font-normal">(Today)</span>
        </h3>
      </div>

      <div className="space-y-3">
        {FLOW_DATA.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <div className="flex items-center gap-2 w-[110px] shrink-0">
              <div className={cn('w-1.5 h-1.5 rounded-full shrink-0', item.dotColor)} />
              <span className="text-[11px] text-ws-text-secondary truncate">{item.label}</span>
            </div>
            <div className="flex-1 h-5 bg-ws-surface-secondary rounded-full overflow-hidden">
              <div
                className={cn('h-full rounded-full transition-all duration-1000', item.color)}
                style={{ width: `${(item.value / MAX_VALUE) * 100}%` }}
              />
            </div>
            <span className="text-[12px] font-semibold text-ws-text-primary w-12 text-right tabular-nums">
              {item.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      {/* Conversion Rate */}
      <div className="mt-4 pt-3 border-t border-ws-border-light flex items-center justify-between">
        <span className="text-[11px] text-ws-text-muted">Conversion Rate</span>
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-bold text-ws-text-primary">72.5%</span>
          <div className="flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3 text-emerald-500" />
            <span className="text-[10px] font-medium text-emerald-500">+8.4% vs Yesterday</span>
          </div>
        </div>
      </div>
    </div>
  );
}
