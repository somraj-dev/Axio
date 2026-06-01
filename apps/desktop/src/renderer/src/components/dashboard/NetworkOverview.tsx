import { Building2, Stethoscope, FlaskConical, Pill, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NetworkNode {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  count: number;
  color: string;
  bgColor: string;
  isHighlighted?: boolean;
}

const NETWORK_NODES: NetworkNode[] = [
  { icon: Building2, label: 'Hospitals', count: 24, color: 'text-blue-600', bgColor: 'bg-blue-50' },
  { icon: Stethoscope, label: 'Clinics', count: 112, color: 'text-indigo-600', bgColor: 'bg-indigo-50' },
  { icon: FlaskConical, label: 'Labs', count: 89, color: 'text-emerald-600', bgColor: 'bg-emerald-100', isHighlighted: true },
  { icon: Pill, label: 'Pharmacies', count: 156, color: 'text-purple-600', bgColor: 'bg-purple-50' },
  { icon: ShieldCheck, label: 'Insurance', count: 18, color: 'text-amber-600', bgColor: 'bg-amber-50' },
];

export function NetworkOverview() {
  return (
    <div className="ws-card p-4">
      <h3 className="text-[13px] font-semibold text-ws-text-primary mb-4">Network Overview</h3>

      <div className="flex items-end justify-between gap-2">
        {NETWORK_NODES.map((node) => (
          <div
            key={node.label}
            className={cn(
              'flex-1 flex flex-col items-center gap-2 py-3 rounded-xl transition-all duration-200',
              node.isHighlighted
                ? 'bg-emerald-50 border-2 border-emerald-300 shadow-sm'
                : 'hover:bg-ws-surface-secondary'
            )}
          >
            <div className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center',
              node.bgColor
            )}>
              <node.icon className={cn('w-5 h-5', node.color)} />
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-ws-text-primary">{node.count}</div>
              <div className="text-[10px] text-ws-text-muted">{node.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Connection lines visualization (simplified) */}
      <div className="mt-3 pt-3 border-t border-ws-border-light">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {[
              { label: 'Active Links', value: '1,248', color: 'text-emerald-500' },
              { label: 'Pending', value: '23', color: 'text-amber-500' },
              { label: 'New Today', value: '+12', color: 'text-blue-500' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-1.5">
                <span className="text-[10px] text-ws-text-muted">{stat.label}</span>
                <span className={cn('text-[11px] font-semibold', stat.color)}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
