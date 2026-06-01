import { 
  TrendingUp, AlertTriangle, BarChart3, ShieldAlert, ArrowRightLeft,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface InsightItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  title: string;
  detail: string;
  badge: string;
  badgeColor: string;
  badgeBg: string;
}

const INSIGHTS: InsightItem[] = [
  {
    id: '1', icon: TrendingUp, iconColor: 'text-blue-500',
    title: 'High patient inflow expected',
    detail: 'Cardiology department at 3 PM',
    badge: 'Prediction', badgeColor: 'text-blue-600', badgeBg: 'bg-blue-50',
  },
  {
    id: '2', icon: AlertTriangle, iconColor: 'text-red-500',
    title: 'ICU occupancy may reach 92%',
    detail: 'By tomorrow 11 AM',
    badge: 'Alert', badgeColor: 'text-red-600', badgeBg: 'bg-red-50',
  },
  {
    id: '3', icon: BarChart3, iconColor: 'text-emerald-500',
    title: 'Revenue forecast',
    detail: '₹3.8 Cr expected this week',
    badge: 'Forecast', badgeColor: 'text-emerald-600', badgeBg: 'bg-emerald-50',
  },
  {
    id: '4', icon: ShieldAlert, iconColor: 'text-orange-500',
    title: 'Claim rejection risk',
    detail: '8 claims need attention',
    badge: 'Action', badgeColor: 'text-orange-600', badgeBg: 'bg-orange-50',
  },
  {
    id: '5', icon: ArrowRightLeft, iconColor: 'text-purple-500',
    title: 'Referral opportunity',
    detail: 'Connect with 3 specialist partners',
    badge: 'Opportunity', badgeColor: 'text-purple-600', badgeBg: 'bg-purple-50',
  },
];

export function AxioIntelligence() {
  return (
    <div className="ws-card p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-ws-accent-purple" />
          <h3 className="text-[13px] font-semibold text-ws-text-primary">Axio Intelligence</h3>
        </div>
        <button className="text-[11px] text-ws-accent-blue font-medium hover:underline">View All Insights</button>
      </div>

      <div className="space-y-2.5">
        {INSIGHTS.map((insight, index) => (
          <div
            key={insight.id}
            className="flex items-start gap-3 p-2 rounded-lg hover:bg-ws-surface-secondary/50 transition-colors cursor-pointer animate-slide-up"
            style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'both' }}
          >
            <insight.icon className={cn('w-4 h-4 shrink-0 mt-0.5', insight.iconColor)} />
            <div className="flex-1 min-w-0">
              <div className="text-[12px] font-medium text-ws-text-primary leading-tight">{insight.title}</div>
              <div className="text-[10px] text-ws-text-muted mt-0.5">{insight.detail}</div>
            </div>
            <span className={cn(
              'shrink-0 px-2 py-0.5 rounded-md text-[10px] font-semibold',
              insight.badgeBg, insight.badgeColor
            )}>
              {insight.badge}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
