import { useEffect, useState, useRef } from 'react';
import { 
  Users, Calendar, UserCheck, IndianRupee, CheckCircle2, ArrowRightLeft,
  TrendingUp, TrendingDown
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPIData {
  id: string;
  label: string;
  value: string;
  change: string;
  changeLabel: string;
  isUp: boolean;
  icon: React.ComponentType<{ className?: string }>;
  sparkline: number[];
  color: string;
}

const KPI_DATA: KPIData[] = [
  {
    id: 'active-patients',
    label: 'Active Patients',
    value: '2,543',
    change: '+12.6%',
    changeLabel: 'vs Yesterday',
    isUp: true,
    icon: Users,
    sparkline: [30, 45, 35, 50, 42, 55, 48, 60, 52, 65, 58, 70],
    color: '#2563eb',
  },
  {
    id: 'appointments',
    label: "Today's Appointments",
    value: '1,287',
    change: '+8.4%',
    changeLabel: 'vs Yesterday',
    isUp: true,
    icon: Calendar,
    sparkline: [40, 38, 45, 42, 50, 48, 52, 55, 50, 58, 60, 62],
    color: '#7c3aed',
  },
  {
    id: 'providers',
    label: 'Providers Online',
    value: '346',
    change: '+5.1%',
    changeLabel: 'vs Yesterday',
    isUp: true,
    icon: UserCheck,
    sparkline: [20, 25, 30, 28, 35, 32, 38, 40, 36, 42, 45, 43],
    color: '#0891b2',
  },
  {
    id: 'revenue',
    label: 'Revenue Today',
    value: '₹48.7L',
    change: '+15.3%',
    changeLabel: 'vs Yesterday',
    isUp: true,
    icon: IndianRupee,
    sparkline: [25, 30, 28, 40, 35, 45, 50, 48, 55, 60, 58, 65],
    color: '#059669',
  },
  {
    id: 'claims',
    label: 'Claim Approval Rate',
    value: '93.2%',
    change: '+2.7%',
    changeLabel: 'vs Yesterday',
    isUp: true,
    icon: CheckCircle2,
    sparkline: [80, 82, 85, 83, 87, 88, 86, 90, 89, 92, 91, 93],
    color: '#d97706',
  },
  {
    id: 'referrals',
    label: 'Network Referrals',
    value: '178',
    change: '+11.2%',
    changeLabel: 'vs Yesterday',
    isUp: true,
    icon: ArrowRightLeft,
    sparkline: [15, 20, 18, 25, 22, 30, 28, 35, 32, 38, 40, 42],
    color: '#db2777',
  },
];

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const width = 120;
  const height = 32;
  const padding = 2;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((v, i) => {
    const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
    const y = height - padding - ((v - min) / range) * (height - 2 * padding);
    return `${x},${y}`;
  });

  const linePath = `M${points.join(' L')}`;
  const areaPath = `${linePath} L${width - padding},${height} L${padding},${height} Z`;

  return (
    <svg width={width} height={height} className="mt-2">
      <defs>
        <linearGradient id={`grad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#grad-${color.replace('#', '')})`} />
      <path d={linePath} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AnimatedValue({ value }: { value: string }) {
  const [displayed, setDisplayed] = useState('');
  const ref = useRef(false);

  useEffect(() => {
    if (ref.current) return;
    ref.current = true;
    // Simple reveal animation
    const chars = value.split('');
    let current = '';
    chars.forEach((char, i) => {
      setTimeout(() => {
        current += char;
        setDisplayed(current);
      }, 30 * i);
    });
  }, [value]);

  return <span>{displayed || value}</span>;
}

export function KPICards() {
  return (
    <div className="grid grid-cols-6 gap-3">
      {KPI_DATA.map((kpi, index) => (
        <div
          key={kpi.id}
          className="kpi-card animate-slide-up"
          style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] text-ws-text-muted font-medium">{kpi.label}</span>
            <kpi.icon className="w-3.5 h-3.5 text-ws-text-placeholder" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-ws-text-primary tracking-tight">
              <AnimatedValue value={kpi.value} />
            </span>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            {kpi.isUp ? (
              <TrendingUp className="w-3 h-3 text-emerald-500" />
            ) : (
              <TrendingDown className="w-3 h-3 text-red-500" />
            )}
            <span className={cn('text-[11px] font-semibold', kpi.isUp ? 'text-emerald-500' : 'text-red-500')}>
              {kpi.change}
            </span>
            <span className="text-[10px] text-ws-text-muted">{kpi.changeLabel}</span>
          </div>
          <MiniSparkline data={kpi.sparkline} color={kpi.color} />
        </div>
      ))}
    </div>
  );
}
