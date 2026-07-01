import { useWorkspaceStore, Tab } from '@/stores/workspaceStore';
import { cn } from '@/lib/utils';
import { 
  X, Pin, PinOff, LayoutDashboard, Users, Calendar, Building2, 
  Stethoscope, FlaskConical, Pill, ShieldCheck, IndianRupee, 
  UsersRound, Network, BarChart3, Brain, Scale, FileText, Settings, Command,
  UserCheck
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, Users, Calendar, Building2, Stethoscope, FlaskConical, 
  Pill, ShieldCheck, IndianRupee, UsersRound, Network, BarChart3, 
  Brain, Scale, FileText, Settings, UserCheck,
};

export function WorkspaceTabs() {
  const { tabs, activeTabId, setActiveTab, closeTab, pinTab, unpinTab } = useWorkspaceStore();

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
  };

  const handleCloseClick = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation();
    closeTab(tabId);
  };

  const handlePinToggle = (e: React.MouseEvent, tab: Tab) => {
    e.stopPropagation();
    if (tab.isPinned) {
      unpinTab(tab.id);
    } else {
      pinTab(tab.id);
    }
  };

  return (
    <div className="h-10 bg-ws-surface border-b border-ws-border flex items-center px-4 gap-1 overflow-x-auto select-none shrink-0 scrollbar-none">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;
        const Icon = ICON_MAP[tab.icon] || Command;

        return (
          <div
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={cn(
              "group relative h-full flex items-center gap-2 px-4 border-r border-ws-border-light cursor-pointer transition-all duration-150 text-[12px] font-medium min-w-[120px] max-w-[200px] shrink-0",
              isActive 
                ? "bg-ws-bg text-ws-accent-blue font-semibold border-t-2 border-t-ws-accent-blue" 
                : "text-ws-text-secondary hover:bg-ws-sidebar-hover hover:text-ws-text-primary"
            )}
          >
            {/* Tab Icon */}
            <Icon className={cn("w-3.5 h-3.5 shrink-0", isActive ? "text-ws-accent-blue" : "text-ws-text-muted")} />

            {/* Tab Title */}
            <span className="truncate flex-1 pr-4">{tab.title}</span>

            {/* Actions panel (Pin & Close) */}
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {/* Pin/Unpin action */}
              <button
                onClick={(e) => handlePinToggle(e, tab)}
                className="p-0.5 rounded hover:bg-ws-surface transition-colors text-ws-text-muted hover:text-ws-text-primary"
                title={tab.isPinned ? "Unpin tab" : "Pin tab"}
              >
                {tab.isPinned ? (
                  <Pin className="w-2.5 h-2.5 text-ws-accent-blue fill-ws-accent-blue/10" />
                ) : (
                  <PinOff className="w-2.5 h-2.5" />
                )}
              </button>

              {/* Close action */}
              {!tab.isPinned && (
                <button
                  onClick={(e) => handleCloseClick(e, tab.id)}
                  className="p-0.5 rounded hover:bg-ws-surface transition-colors text-ws-text-muted hover:text-ws-accent-red"
                  title="Close tab"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </div>

            {/* Pin Badge when not hovered but pinned */}
            {tab.isPinned && (
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 group-hover:hidden transition-all duration-100">
                <Pin className="w-2.5 h-2.5 text-ws-text-placeholder rotate-45" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
