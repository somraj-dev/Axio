import { create } from 'zustand';
import type { CommandItem } from '@axiovital/types';

interface CommandStore {
  isOpen: boolean;
  query: string;
  selectedIndex: number;
  recentSearches: string[];
  items: CommandItem[];

  open: () => void;
  close: () => void;
  toggle: () => void;
  setQuery: (query: string) => void;
  setSelectedIndex: (index: number) => void;
  addRecentSearch: (query: string) => void;
  getFilteredItems: () => CommandItem[];
}

const DEFAULT_COMMANDS: CommandItem[] = [
  // Navigation
  { id: 'nav-dashboard', type: 'navigation', title: 'Dashboard', subtitle: 'Real-time operational overview', icon: 'LayoutDashboard', action: 'navigate:dashboard', keywords: ['home', 'overview', 'main'] },
  { id: 'nav-patients', type: 'navigation', title: 'Patient Registry', subtitle: 'Search and manage patients', icon: 'Users', action: 'navigate:patients', keywords: ['patient', 'registry', 'search'] },
  { id: 'nav-appointments', type: 'navigation', title: 'Appointments', subtitle: 'Schedule and manage appointments', icon: 'Calendar', action: 'navigate:appointments', keywords: ['appointment', 'schedule', 'booking'] },
  { id: 'nav-claims', type: 'navigation', title: 'Claims', subtitle: 'Insurance claims management', icon: 'FileCheck', action: 'navigate:claims', keywords: ['claim', 'insurance', 'billing'] },
  { id: 'nav-revenue', type: 'navigation', title: 'Revenue', subtitle: 'Revenue cycle management', icon: 'IndianRupee', action: 'navigate:revenue', keywords: ['revenue', 'billing', 'payment', 'money'] },
  { id: 'nav-analytics', type: 'navigation', title: 'Analytics', subtitle: 'Reports and insights', icon: 'BarChart3', action: 'navigate:analytics', keywords: ['analytics', 'report', 'chart', 'data'] },
  { id: 'nav-network', type: 'navigation', title: 'Provider Network', subtitle: 'Network management', icon: 'Network', action: 'navigate:network', keywords: ['network', 'provider', 'referral'] },
  { id: 'nav-referrals', type: 'navigation', title: 'Referrals', subtitle: 'Referral tracking', icon: 'ArrowRightLeft', action: 'navigate:referrals', keywords: ['referral', 'transfer'] },
  { id: 'nav-communications', type: 'navigation', title: 'Communications', subtitle: 'Secure messaging', icon: 'MessageSquare', action: 'navigate:communications', keywords: ['message', 'chat', 'communication'] },
  { id: 'nav-workforce', type: 'navigation', title: 'Workforce Roster', subtitle: 'Manage medical staff and schedules', icon: 'UsersRound', action: 'navigate:workforce', keywords: ['workforce', 'staff', 'roster', 'doctors', 'nurses'] },
  { id: 'nav-intelligence', type: 'navigation', title: 'AI Intelligence', subtitle: 'Clinical insights and network operations', icon: 'Brain', action: 'navigate:intelligence', keywords: ['intelligence', 'ai', 'insight', 'clinical'] },
  { id: 'nav-compliance', type: 'navigation', title: 'Compliance & Auditing', subtitle: 'HIPAA and security compliance logs', icon: 'Scale', action: 'navigate:compliance', keywords: ['compliance', 'audit', 'hipaa', 'security'] },
  { id: 'nav-reports', type: 'navigation', title: 'Reports & Export', subtitle: 'Generate system and revenue reports', icon: 'FileText', action: 'navigate:reports', keywords: ['report', 'export', 'pdf', 'csv'] },
  { id: 'nav-settings', type: 'navigation', title: 'Settings', subtitle: 'Organization & system settings', icon: 'Settings', action: 'navigate:settings', keywords: ['setting', 'config', 'preference'] },

  // Actions
  { id: 'action-new-patient', type: 'action', title: 'Register New Patient', subtitle: 'Add a new patient record', icon: 'UserPlus', shortcut: 'Ctrl+N', action: 'action:newPatient', keywords: ['new', 'add', 'patient', 'register'] },
  { id: 'action-new-appointment', type: 'action', title: 'Schedule Appointment', subtitle: 'Create a new appointment', icon: 'CalendarPlus', shortcut: 'Ctrl+Shift+A', action: 'action:newAppointment', keywords: ['new', 'schedule', 'appointment'] },
  { id: 'action-new-claim', type: 'action', title: 'Submit New Claim', subtitle: 'Create and submit insurance claim', icon: 'FilePlus', action: 'action:newClaim', keywords: ['new', 'claim', 'submit'] },

  // Reports
  { id: 'report-daily', type: 'report', title: 'Daily Operations Report', subtitle: 'Today\'s operational summary', icon: 'FileText', action: 'report:daily', keywords: ['daily', 'report', 'today'] },
  { id: 'report-revenue', type: 'report', title: 'Revenue Report', subtitle: 'Revenue cycle analytics', icon: 'TrendingUp', action: 'report:revenue', keywords: ['revenue', 'report', 'financial'] },
  { id: 'report-occupancy', type: 'report', title: 'Occupancy Report', subtitle: 'Bed and facility utilization', icon: 'BedDouble', action: 'report:occupancy', keywords: ['occupancy', 'bed', 'utilization'] },
];

export const useCommandStore = create<CommandStore>((set, get) => ({
  isOpen: false,
  query: '',
  selectedIndex: 0,
  recentSearches: [],
  items: DEFAULT_COMMANDS,

  open: () => set({ isOpen: true, query: '', selectedIndex: 0 }),
  close: () => set({ isOpen: false, query: '', selectedIndex: 0 }),
  toggle: () => {
    const { isOpen } = get();
    if (isOpen) {
      get().close();
    } else {
      get().open();
    }
  },
  setQuery: (query) => set({ query, selectedIndex: 0 }),
  setSelectedIndex: (index) => set({ selectedIndex: index }),

  addRecentSearch: (query) => {
    const { recentSearches } = get();
    const updated = [query, ...recentSearches.filter((s) => s !== query)].slice(0, 5);
    set({ recentSearches: updated });
  },

  getFilteredItems: () => {
    const { query, items } = get();
    if (!query.trim()) return items;

    const lowerQuery = query.toLowerCase();
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.subtitle?.toLowerCase().includes(lowerQuery) ||
        item.keywords.some((k) => k.includes(lowerQuery)),
    );
  },
}));
