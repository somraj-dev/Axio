import { useEffect, useRef } from 'react';
import { 
  UserPlus, FileCheck, CreditCard, ArrowRightLeft, CheckCircle2, Calendar, 
  FlaskConical, ChevronLeft, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StreamEvent {
  id: string;
  time: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  title: string;
  detail: string;
}

const STREAM_EVENTS: StreamEvent[] = [
  { id: '1', time: '10:37 AM', icon: UserPlus, iconColor: 'text-blue-500', title: 'Patient Check-in', detail: 'AX-83101' },
  { id: '2', time: '10:37 AM', icon: FlaskConical, iconColor: 'text-purple-500', title: 'Lab Report', detail: 'Blood Test Completed' },
  { id: '3', time: '10:36 AM', icon: FileCheck, iconColor: 'text-emerald-500', title: 'Claim Approved', detail: 'Max Bupa • ₹24,560' },
  { id: '4', time: '10:37 AM', icon: ArrowRightLeft, iconColor: 'text-orange-500', title: 'Referral Sent', detail: 'To: Fortis Hospital' },
  { id: '5', time: '10:35 AM', icon: CreditCard, iconColor: 'text-green-500', title: 'Payment Received', detail: '₹5,480' },
  { id: '6', time: '10:35 AM', icon: Calendar, iconColor: 'text-indigo-500', title: 'Appointment Booked', detail: 'Dr. Neha Sharma' },
  { id: '7', time: '10:34 AM', icon: UserPlus, iconColor: 'text-blue-500', title: 'Patient Check-in', detail: 'AX-83102' },
  { id: '8', time: '10:33 AM', icon: CheckCircle2, iconColor: 'text-emerald-500', title: 'Discharge Completed', detail: 'Ward B - Bed 14' },
  { id: '9', time: '10:32 AM', icon: FlaskConical, iconColor: 'text-purple-500', title: 'X-Ray Report', detail: 'Radiology Complete' },
  { id: '10', time: '10:31 AM', icon: CreditCard, iconColor: 'text-green-500', title: 'Insurance Processed', detail: 'HDFC Ergo ₹18,200' },
];

export function ActivityStream() {
  return (
    <div className="h-[var(--activity-height)] bg-ws-surface border-t border-ws-border flex items-center px-4 gap-3 shrink-0">
      {/* Label */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[11px] font-semibold text-ws-text-primary">Real-time System Stream</span>
        <div className="flex items-center gap-1">
          <div className="live-dot" />
          <span className="text-[10px] font-semibold text-red-500">Live</span>
        </div>
      </div>

      {/* Separator */}
      <div className="w-px h-5 bg-ws-border shrink-0" />

      {/* Scrolling Ticker */}
      <div className="flex-1 overflow-hidden relative">
        <div className="flex items-center gap-6 animate-ticker whitespace-nowrap">
          {/* Duplicate for seamless loop */}
          {[...STREAM_EVENTS, ...STREAM_EVENTS].map((event, idx) => (
            <div
              key={`${event.id}-${idx}`}
              className="flex items-center gap-2 shrink-0"
            >
              <span className="text-[10px] text-ws-text-muted font-mono">{event.time}</span>
              <event.icon className={cn('w-3.5 h-3.5 shrink-0', event.iconColor)} />
              <span className="text-[11px] font-medium text-ws-text-primary">{event.title}</span>
              <span className="text-[11px] text-ws-text-muted">{event.detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="flex items-center gap-1 shrink-0">
        <button className="p-1 rounded hover:bg-ws-surface-secondary transition-colors">
          <ChevronLeft className="w-3.5 h-3.5 text-ws-text-muted" />
        </button>
        <button className="p-1 rounded hover:bg-ws-surface-secondary transition-colors">
          <ChevronRight className="w-3.5 h-3.5 text-ws-text-muted" />
        </button>
      </div>
    </div>
  );
}
