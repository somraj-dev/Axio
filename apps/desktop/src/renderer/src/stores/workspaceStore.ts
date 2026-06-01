import { create } from 'zustand';
import type { WorkspaceModuleId } from '@axiovital/types';
import { generateId } from '@/lib/utils';

export interface Tab {
  id: string;
  moduleId: WorkspaceModuleId;
  title: string;
  icon: string;
  isPinned: boolean;
  openedAt: number;
}

interface WorkspaceStore {
  tabs: Tab[];
  activeTabId: string | null;
  sidebarCollapsed: boolean;
  intelligenceFeedVisible: boolean;
  activityStreamVisible: boolean;

  openTab: (moduleId: WorkspaceModuleId, title: string, icon: string) => void;
  closeTab: (tabId: string) => void;
  setActiveTab: (tabId: string) => void;
  pinTab: (tabId: string) => void;
  unpinTab: (tabId: string) => void;
  reorderTabs: (fromIndex: number, toIndex: number) => void;
  toggleSidebar: () => void;
  toggleIntelligenceFeed: () => void;
  toggleActivityStream: () => void;
}

const DEFAULT_TAB: Tab = {
  id: 'tab-dashboard',
  moduleId: 'dashboard',
  title: 'Dashboard',
  icon: 'LayoutDashboard',
  isPinned: true,
  openedAt: Date.now(),
};

export const useWorkspaceStore = create<WorkspaceStore>((set, get) => ({
  tabs: [DEFAULT_TAB],
  activeTabId: DEFAULT_TAB.id,
  sidebarCollapsed: false,
  intelligenceFeedVisible: true,
  activityStreamVisible: true,

  openTab: (moduleId, title, icon) => {
    const { tabs } = get();
    // Check if a tab with this moduleId already exists
    const existing = tabs.find((t) => t.moduleId === moduleId);
    if (existing) {
      set({ activeTabId: existing.id });
      return;
    }

    const newTab: Tab = {
      id: `tab-${generateId()}`,
      moduleId,
      title,
      icon,
      isPinned: false,
      openedAt: Date.now(),
    };

    set({
      tabs: [...tabs, newTab],
      activeTabId: newTab.id,
    });
  },

  closeTab: (tabId) => {
    const { tabs, activeTabId } = get();
    const tab = tabs.find((t) => t.id === tabId);
    if (!tab || tab.isPinned) return;

    const newTabs = tabs.filter((t) => t.id !== tabId);
    let newActiveTabId = activeTabId;

    if (activeTabId === tabId) {
      const closedIndex = tabs.findIndex((t) => t.id === tabId);
      const nextTab = newTabs[Math.min(closedIndex, newTabs.length - 1)];
      newActiveTabId = nextTab?.id ?? null;
    }

    set({ tabs: newTabs, activeTabId: newActiveTabId });
  },

  setActiveTab: (tabId) => set({ activeTabId: tabId }),

  pinTab: (tabId) => {
    set({
      tabs: get().tabs.map((t) => (t.id === tabId ? { ...t, isPinned: true } : t)),
    });
  },

  unpinTab: (tabId) => {
    set({
      tabs: get().tabs.map((t) => (t.id === tabId ? { ...t, isPinned: false } : t)),
    });
  },

  reorderTabs: (fromIndex, toIndex) => {
    const tabs = [...get().tabs];
    const [moved] = tabs.splice(fromIndex, 1);
    tabs.splice(toIndex, 0, moved);
    set({ tabs });
  },

  toggleSidebar: () => set({ sidebarCollapsed: !get().sidebarCollapsed }),
  toggleIntelligenceFeed: () => set({ intelligenceFeedVisible: !get().intelligenceFeedVisible }),
  toggleActivityStream: () => set({ activityStreamVisible: !get().activityStreamVisible }),
}));
