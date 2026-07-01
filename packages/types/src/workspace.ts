export type WorkspaceModuleId =
  | 'dashboard'
  | 'patients'
  | 'appointments'
  | 'claims'
  | 'revenue'
  | 'analytics'
  | 'network'
  | 'referrals'
  | 'communications'
  | 'settings'
  | 'workforce'
  | 'intelligence'
  | 'compliance'
  | 'reports'
  | 'profile';

export interface WorkspaceTab {
  id: string;
  moduleId: WorkspaceModuleId;
  title: string;
  icon: string;
  isActive: boolean;
  isPinned: boolean;
  data?: Record<string, unknown>;
  openedAt: string;
}

export interface WorkspaceLayout {
  sidebarCollapsed: boolean;
  sidebarWidth: number;
  intelligenceFeedVisible: boolean;
  intelligenceFeedWidth: number;
  activityStreamVisible: boolean;
  activityStreamHeight: number;
}

export interface CommandItem {
  id: string;
  type: 'navigation' | 'action' | 'patient' | 'provider' | 'report' | 'setting';
  title: string;
  subtitle?: string;
  icon?: string;
  shortcut?: string;
  action: string;
  keywords: string[];
}

export interface ActivityEvent {
  id: string;
  type: 'appointment' | 'admission' | 'discharge' | 'billing' | 'alert' | 'system';
  title: string;
  description: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical' | 'success';
  source: string;
}

export interface IntelligenceItem {
  id: string;
  type: 'alert' | 'compliance' | 'network' | 'insight' | 'notification';
  title: string;
  body: string;
  timestamp: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  isRead: boolean;
  actionUrl?: string;
}
