import { useState } from 'react';
import {
  LayoutDashboard, Users, UserCheck, Calendar, Building2, Stethoscope,
  FlaskConical, Pill, ShieldCheck, IndianRupee, UsersRound, Network,
  BarChart3, Brain, Scale, FileText, Settings, ChevronDown, ChevronRight,
  ExternalLink, CheckCircle2, TrendingUp, ArrowLeftRight, Repeat2, FileStack
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import { useLicenseStore } from '@/stores/licenseStore';
import type { WorkspaceModuleId } from '@axiovital/types';

interface NavItem {
  id: WorkspaceModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  iconName: string;
  section?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard, iconName: 'LayoutDashboard' },
  { id: 'patients', label: 'Patients', icon: Users, iconName: 'Users' },
  { id: 'appointments', label: 'Appointments', icon: Calendar, iconName: 'Calendar', section: 'divider' },
  { id: 'network', label: 'Facilities', icon: Building2, iconName: 'Building2' },
  { id: 'referrals', label: 'Clinical Operations', icon: Stethoscope, iconName: 'Stethoscope', section: 'divider' },
  { id: 'analytics', label: 'Labs & Diagnostics', icon: FlaskConical, iconName: 'FlaskConical' },
  { id: 'communications', label: 'Pharmacy', icon: Pill, iconName: 'Pill' },
  { id: 'claims', label: 'Claims & Insurance', icon: ShieldCheck, iconName: 'ShieldCheck', section: 'divider' },
  { id: 'revenue', label: 'Revenue', icon: IndianRupee, iconName: 'IndianRupee' },
  { id: 'workforce', label: 'Workforce', icon: UsersRound, iconName: 'UsersRound', section: 'divider' },
];

const NAV_ITEMS_SECONDARY: NavItem[] = [
  { id: 'network', label: 'Network', icon: Network, iconName: 'Network' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, iconName: 'BarChart3' },
  { id: 'intelligence', label: 'Intelligence', icon: Brain, iconName: 'Brain' },
  { id: 'compliance', label: 'Compliance', icon: Scale, iconName: 'Scale' },
  { id: 'reports', label: 'Reports', icon: FileText, iconName: 'FileText' },
  { id: 'settings', label: 'Settings', icon: Settings, iconName: 'Settings' },
];

interface SidebarStatsItem {
  label: string;
  value: string;
  change: string;
  isUp: boolean;
}

const STATS: SidebarStatsItem[] = [
  { label: 'Network Members', value: '399', change: '+12.4%', isUp: true },
  { label: 'Active Connections', value: '1,248', change: '+9.8%', isUp: true },
  { label: 'Referrals Today', value: '178', change: '+5.2%', isUp: true },
  { label: 'Transactions Today', value: '2,456', change: '+10.5%', isUp: true },
  { label: 'Record Exchanges', value: '4,289', change: '+3.4%', isUp: true },
];

export function Sidebar() {
  const { tabs, activeTabId, openTab } = useWorkspaceStore();
  const { data: licenseData } = useLicenseStore();
  const activeModuleId = tabs.find(t => t.id === activeTabId)?.moduleId;

  const handleNavClick = (item: NavItem) => {
    openTab(item.id, item.label, item.iconName);
  };

  return (
    <div className="w-[var(--sidebar-width)] h-full bg-ws-sidebar border-r border-ws-border flex flex-col shrink-0 select-none">
      {/* Organization Selector */}
      <div className="px-3 pt-3 pb-2">
        <button className="w-full flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-ws-sidebar-hover transition-colors">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shrink-0">
            <Building2 className="w-4.5 h-4.5 text-white" />
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="text-[13px] font-semibold text-ws-text-primary truncate">
              {licenseData?.organizationName || 'Apollo Hospital'}
            </div>
            <div className="text-[10px] text-ws-text-muted">Network</div>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-ws-text-muted shrink-0" />
        </button>
      </div>

      {/* Primary Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-1">
        <div className="space-y-0.5">
          {NAV_ITEMS.map((item, index) => (
            <div key={item.id}>
              {item.section === 'divider' && index > 0 && (
                <div className="h-px bg-ws-border-light mx-2 my-2" />
              )}
              <button
                onClick={() => handleNavClick(item)}
                className={cn(
                  'nav-item w-full',
                  activeModuleId === item.id && 'nav-item-active'
                )}
              >
                <item.icon className={cn(
                  'w-4 h-4 shrink-0',
                  activeModuleId === item.id ? 'text-ws-accent-blue' : 'text-ws-text-muted'
                )} />
                <span className="truncate">{item.label}</span>
              </button>
            </div>
          ))}

          <div className="h-px bg-ws-border-light mx-2 my-2" />

          {NAV_ITEMS_SECONDARY.map((item) => (
            <button
              key={item.id}
              className={cn(
                'nav-item w-full',
                activeModuleId === item.id && 'nav-item-active'
              )}
              onClick={() => handleNavClick(item)}
            >
              <item.icon className={cn(
                'w-4 h-4 shrink-0',
                activeModuleId === item.id ? 'text-ws-accent-blue' : 'text-ws-text-muted'
              )} />
              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Bottom Section - License & Stats */}
      <div className="border-t border-ws-border px-3 py-3 space-y-3">
        {/* License Info */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-ws-text-muted font-mono">Axio ID:</span>
            <span className="text-[10px] font-mono font-semibold text-ws-text-primary">AX-HSP-0001</span>
            <span className="inline-flex items-center gap-0.5 text-[9px] text-emerald-600 font-medium bg-emerald-50 px-1 py-0.5 rounded">
              <CheckCircle2 className="w-2.5 h-2.5" /> Verified
            </span>
          </div>
          <div className="text-[10px] text-ws-text-muted">
            Plan: <span className="text-ws-accent-blue font-semibold">Enterprise</span>
          </div>
          <div className="text-[10px] text-ws-text-muted">
            Valid till {licenseData?.expiresAt ? new Date(licenseData.expiresAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '31 Dec 2025'}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-1">
              <span className="text-[10px] text-ws-text-muted truncate">{stat.label}</span>
              <span className="text-[11px] font-semibold text-ws-text-primary">{stat.value}</span>
              <span className={cn('text-[9px] font-medium', stat.isUp ? 'text-emerald-500' : 'text-red-500')}>
                {stat.change}
              </span>
            </div>
          ))}
        </div>

        {/* View System Logs */}
        <button className="flex items-center gap-1.5 text-[11px] text-ws-text-muted hover:text-ws-accent-blue transition-colors">
          <span>View System Logs</span>
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
