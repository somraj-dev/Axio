import { 
  UserPlus, CheckCircle2, FileText, ShieldCheck, ArrowRightLeft,
  CreditCard, BedDouble, Stethoscope
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeedEvent {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  title: string;
  detail: string;
  time: string;
}

const FEED_EVENTS: FeedEvent[] = [
  {
    id: '1', icon: UserPlus, iconBg: 'bg-blue-50', iconColor: 'text-blue-500',
    title: 'New patient registered', detail: 'AX-PT-82931', time: '2 min ago',
  },
  {
    id: '2', icon: CheckCircle2, iconBg: 'bg-emerald-50', iconColor: 'text-emerald-500',
    title: 'Appointment completed', detail: 'Dr. Neha Sharma', time: '5 min ago',
  },
  {
    id: '3', icon: FileText, iconBg: 'bg-purple-50', iconColor: 'text-purple-500',
    title: 'Lab report uploaded', detail: 'Pathology - Blood Test', time: '8 min ago',
  },
  {
    id: '4', icon: ShieldCheck, iconBg: 'bg-green-50', iconColor: 'text-green-600',
    title: 'Insurance claim approved', detail: 'Max Bupa - ₹24,560', time: '10 min ago',
  },
  {
    id: '5', icon: ArrowRightLeft, iconBg: 'bg-orange-50', iconColor: 'text-orange-500',
    title: 'Referral received', detail: 'Apollo Clinic, Indiranagar', time: '12 min ago',
  },
  {
    id: '6', icon: CreditCard, iconBg: 'bg-cyan-50', iconColor: 'text-cyan-600',
    title: 'Payment collected', detail: '₹5,480 - OPD Consultation', time: '15 min ago',
  },
  {
    id: '7', icon: BedDouble, iconBg: 'bg-indigo-50', iconColor: 'text-indigo-500',
    title: 'Bed assigned', detail: 'ICU - Bed 12', time: '18 min ago',
  },
  {
    id: '8', icon: Stethoscope, iconBg: 'bg-teal-50', iconColor: 'text-teal-600',
    title: 'Doctor available', detail: 'Dr. Arjun Patel (Cardiology)', time: '20 min ago',
  },
];

export function LiveActivityFeed() {
  return (
    <div className="h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="section-header">Live Activity Feed</h2>
        <button className="text-[11px] text-ws-accent-blue font-medium hover:underline">View All</button>
      </div>

      <div className="ws-card p-0 overflow-hidden">
        <div className="divide-y divide-ws-border-light max-h-[400px] overflow-y-auto">
          {FEED_EVENTS.map((event, index) => (
            <div
              key={event.id}
              className="flex items-start gap-3 px-3 py-3 hover:bg-ws-surface-secondary/50 transition-colors cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
            >
              <div className={cn(
                'w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5',
                event.iconBg
              )}>
                <event.icon className={cn('w-3.5 h-3.5', event.iconColor)} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-medium text-ws-text-primary">{event.title}</div>
                <div className="text-[11px] text-ws-text-muted truncate">{event.detail}</div>
              </div>
              <span className="text-[10px] text-ws-text-muted shrink-0 mt-0.5">{event.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
