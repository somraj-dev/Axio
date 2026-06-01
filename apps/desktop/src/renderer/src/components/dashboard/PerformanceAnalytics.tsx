import { useState } from 'react';
import { TrendingUp, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const TABS = ['Revenue', 'Patients', 'Referrals', 'Utilization', 'Claims'] as const;

// Revenue data points for the line chart
const CHART_DATA = [
  { date: '10 Feb', value: 280 },
  { date: '11 Feb', value: 310 },
  { date: '12 Feb', value: 295 },
  { date: '13 Feb', value: 340 },
  { date: '14 Feb', value: 320 },
  { date: '15 Feb', value: 365 },
  { date: '16 Feb', value: 328 },
];

function MiniLineChart() {
  const width = 300;
  const height = 120;
  const padding = { top: 10, right: 10, bottom: 24, left: 40 };

  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const values = CHART_DATA.map((d) => d.value);
  const minVal = Math.min(...values) * 0.9;
  const maxVal = Math.max(...values) * 1.05;
  const range = maxVal - minVal;

  // Y-axis labels
  const yLabels = [
    Math.round(maxVal),
    Math.round(minVal + range * 0.66),
    Math.round(minVal + range * 0.33),
    Math.round(minVal),
  ];

  const points = CHART_DATA.map((d, i) => ({
    x: padding.left + (i / (CHART_DATA.length - 1)) * chartWidth,
    y: padding.top + chartHeight - ((d.value - minVal) / range) * chartHeight,
  }));

  const linePath = `M${points.map((p) => `${p.x},${p.y}`).join(' L')}`;
  const areaPath = `${linePath} L${points[points.length - 1].x},${padding.top + chartHeight} L${points[0].x},${padding.top + chartHeight} Z`;

  return (
    <svg width={width} height={height} className="w-full">
      {/* Grid lines */}
      {yLabels.map((label, i) => {
        const y = padding.top + (i / (yLabels.length - 1)) * chartHeight;
        return (
          <g key={i}>
            <line x1={padding.left} x2={width - padding.right} y1={y} y2={y}
              stroke="#e5e7f0" strokeWidth="0.5" strokeDasharray="3,3" />
            <text x={padding.left - 6} y={y + 3} textAnchor="end"
              className="text-[9px] fill-ws-text-muted" fontFamily="Inter">
              {label}L
            </text>
          </g>
        );
      })}

      {/* X-axis labels */}
      {CHART_DATA.map((d, i) => (
        <text
          key={i}
          x={padding.left + (i / (CHART_DATA.length - 1)) * chartWidth}
          y={height - 4}
          textAnchor="middle"
          className="text-[9px] fill-ws-text-muted"
          fontFamily="Inter"
        >
          {d.date}
        </text>
      ))}

      {/* Area fill */}
      <defs>
        <linearGradient id="perfGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#perfGrad)" />

      {/* Line */}
      <path d={linePath} fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Data points */}
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
      ))}
    </svg>
  );
}

export function PerformanceAnalytics() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Revenue');

  return (
    <div className="ws-card p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[13px] font-semibold text-ws-text-primary">Performance Analytics</h3>
        <button className="flex items-center gap-1 text-[11px] text-ws-text-secondary hover:text-ws-text-primary">
          <span>This Week</span>
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-4">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-2.5 py-1 rounded-md text-[11px] font-medium transition-all',
              activeTab === tab
                ? 'bg-ws-accent-blue text-white'
                : 'text-ws-text-muted hover:text-ws-text-secondary hover:bg-ws-surface-secondary'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Total */}
      <div className="flex items-baseline gap-3 mb-3">
        <div>
          <div className="text-[10px] text-ws-text-muted">Total Revenue</div>
          <div className="text-xl font-bold text-ws-text-primary">₹3.28Cr</div>
        </div>
        <div className="flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-emerald-500" />
          <span className="text-[11px] font-semibold text-emerald-500">+14.6%</span>
        </div>
        <div className="text-[10px] text-ws-text-muted">
          <span className="font-medium text-emerald-600">₹52.6L</span>
          <span className="ml-1">14 Feb 2025</span>
        </div>
      </div>

      {/* Chart */}
      <MiniLineChart />
    </div>
  );
}
