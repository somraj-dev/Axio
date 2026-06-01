import { Stethoscope, ClipboardList, Syringe, FlaskConical, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ScheduleItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  color: string;
}

const SCHEDULE_DATA: ScheduleItem[] = [
  { icon: Stethoscope, label: 'OPD Consultations', value: 856, color: 'text-blue-500' },
  { icon: ClipboardList, label: 'Procedures', value: 128, color: 'text-purple-500' },
  { icon: Syringe, label: 'Surgeries', value: 32, color: 'text-red-500' },
  { icon: FlaskConical, label: 'Diagnostics', value: 271, color: 'text-cyan-500' },
  { icon: RotateCcw, label: 'Follow Ups', value: 412, color: 'text-emerald-500' },
];

export function ScheduleSnapshot() {
  return (
    <div className="ws-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[13px] font-semibold text-ws-text-primary">Today's Schedule Snapshot</h3>
      </div>

      <div className="space-y-3">
        {SCHEDULE_DATA.map((item, index) => (
          <div
            key={item.label}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-ws-surface-secondary transition-colors animate-slide-up"
            style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'both' }}
          >
            <div className={cn(
              'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
              item.color === 'text-blue-500' ? 'bg-blue-50' :
              item.color === 'text-purple-500' ? 'bg-purple-50' :
              item.color === 'text-red-500' ? 'bg-red-50' :
              item.color === 'text-cyan-500' ? 'bg-cyan-50' :
              'bg-emerald-50'
            )}>
              <item.icon className={cn('w-4 h-4', item.color)} />
            </div>
            <span className="text-[12px] text-ws-text-secondary flex-1">{item.label}</span>
            <span className="text-[14px] font-bold text-ws-text-primary tabular-nums">
              {item.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
