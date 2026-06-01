import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';

interface UtilizationData {
  label: string;
  value: number;
  color: string;
}

const UTIL_DATA: UtilizationData[] = [
  { label: 'Completed', value: 1003, color: '#2563eb' },
  { label: 'Cancelled', value: 132, color: '#ef4444' },
  { label: 'No Show', value: 152, color: '#f59e0b' },
];

const TOTAL = 1287;
const UTILIZED_PCT = 78;

export function AppointmentUtilization() {
  const [animatedPct, setAnimatedPct] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;
    const duration = 1200;
    const startTime = performance.now();

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setAnimatedPct(Math.round(eased * UTILIZED_PCT));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, []);

  // SVG donut chart
  const size = 140;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const completedPct = (UTIL_DATA[0].value / TOTAL) * 100;
  const cancelledPct = (UTIL_DATA[1].value / TOTAL) * 100;
  const noShowPct = (UTIL_DATA[2].value / TOTAL) * 100;

  const completedOffset = circumference * (1 - completedPct / 100);
  const cancelledStart = completedPct;
  const noShowStart = completedPct + cancelledPct;

  return (
    <div className="ws-card p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[13px] font-semibold text-ws-text-primary">Appointment Utilization</h3>
      </div>

      <div className="flex items-center gap-4">
        {/* Donut Chart */}
        <div className="relative shrink-0">
          <svg width={size} height={size} className="transform -rotate-90">
            {/* Background track */}
            <circle
              cx={size / 2} cy={size / 2} r={radius}
              fill="none" stroke="#e5e7f0" strokeWidth={strokeWidth}
            />
            {/* Completed arc */}
            <circle
              cx={size / 2} cy={size / 2} r={radius}
              fill="none" stroke={UTIL_DATA[0].color} strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - (animatedPct / 100) * (completedPct / UTILIZED_PCT))}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            {/* Cancelled arc */}
            <circle
              cx={size / 2} cy={size / 2} r={radius}
              fill="none" stroke={UTIL_DATA[1].color} strokeWidth={strokeWidth}
              strokeDasharray={`${(cancelledPct / 100) * circumference} ${circumference}`}
              strokeDashoffset={-(completedPct / 100) * circumference}
              strokeLinecap="round"
            />
            {/* No Show arc */}
            <circle
              cx={size / 2} cy={size / 2} r={radius}
              fill="none" stroke={UTIL_DATA[2].color} strokeWidth={strokeWidth}
              strokeDasharray={`${(noShowPct / 100) * circumference} ${circumference}`}
              strokeDashoffset={-((completedPct + cancelledPct) / 100) * circumference}
              strokeLinecap="round"
            />
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-ws-text-primary">{animatedPct}%</span>
            <span className="text-[10px] text-ws-text-muted">Utilized</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 space-y-3">
          <div className="text-[11px] text-ws-text-muted">
            Total Appointments
            <div className="text-lg font-bold text-ws-text-primary mt-0.5">{TOTAL.toLocaleString()}</div>
          </div>

          <div className="space-y-2">
            {UTIL_DATA.map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[11px] text-ws-text-secondary">{item.label}</span>
                </div>
                <span className="text-[12px] font-semibold text-ws-text-primary tabular-nums">
                  {item.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
