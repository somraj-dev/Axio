import { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, LayoutDashboard, Users, Calendar, FileCheck, IndianRupee,
  BarChart3, Network, ArrowRightLeft, MessageSquare, Settings,
  UserPlus, CalendarPlus, FilePlus, FileText, TrendingUp, BedDouble,
  Command, CornerDownLeft, ArrowUp, ArrowDown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCommandStore } from '@/stores/commandStore';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import type { WorkspaceModuleId } from '@axiovital/types';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, Users, Calendar, FileCheck, IndianRupee,
  BarChart3, Network, ArrowRightLeft, MessageSquare, Settings,
  UserPlus, CalendarPlus, FilePlus, FileText, TrendingUp, BedDouble,
  UserCheck: Users,
};

const CATEGORY_LABELS: Record<string, string> = {
  navigation: 'Navigation',
  action: 'Quick Actions',
  patient: 'Patients',
  provider: 'Providers',
  report: 'Reports',
  setting: 'Settings',
};

export function CommandPalette() {
  const { isOpen, query, selectedIndex, close, setQuery, setSelectedIndex, getFilteredItems, addRecentSearch } = useCommandStore();
  const { openTab } = useWorkspaceStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filteredItems = getFilteredItems();

  // Group by category
  const grouped = filteredItems.reduce((acc, item) => {
    if (!acc[item.type]) acc[item.type] = [];
    acc[item.type].push(item);
    return acc;
  }, {} as Record<string, typeof filteredItems>);

  // Flatten for keyboard navigation
  const flatItems = Object.values(grouped).flat();

  const executeItem = useCallback((item: (typeof flatItems)[number]) => {
    if (query) addRecentSearch(query);

    if (item.action.startsWith('navigate:')) {
      const moduleId = item.action.split(':')[1] as WorkspaceModuleId;
      openTab(moduleId, item.title, item.icon || '');
    }

    close();
  }, [query, addRecentSearch, openTab, close]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          close();
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(Math.min(selectedIndex + 1, flatItems.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(Math.max(selectedIndex - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (flatItems[selectedIndex]) {
            executeItem(flatItems[selectedIndex]);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, flatItems, close, setSelectedIndex, executeItem]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Scroll selected item into view
  useEffect(() => {
    if (listRef.current) {
      const selected = listRef.current.querySelector('[data-selected="true"]');
      selected?.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  let itemIndex = -1;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            onClick={close}
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[15%] left-1/2 -translate-x-1/2 w-[580px] max-h-[480px] bg-white rounded-xl shadow-dropdown border border-ws-border overflow-hidden z-50"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-ws-border">
              <Search className="w-4 h-4 text-ws-text-muted shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands, patients, reports..."
                className="flex-1 bg-transparent text-sm text-ws-text-primary placeholder:text-ws-text-placeholder outline-none"
              />
              <kbd className="kbd text-[9px]">ESC</kbd>
            </div>

            {/* Results */}
            <div ref={listRef} className="overflow-y-auto max-h-[360px] py-2">
              {Object.entries(grouped).map(([category, items]) => (
                <div key={category}>
                  <div className="px-4 py-1.5">
                    <span className="text-[10px] font-semibold text-ws-text-muted uppercase tracking-wider">
                      {CATEGORY_LABELS[category] || category}
                    </span>
                  </div>
                  {items.map((item) => {
                    itemIndex++;
                    const isSelected = itemIndex === selectedIndex;
                    const Icon = ICON_MAP[item.icon || ''] || Command;
                    const currentIndex = itemIndex;

                    return (
                      <button
                        key={item.id}
                        data-selected={isSelected}
                        onClick={() => executeItem(item)}
                        onMouseEnter={() => setSelectedIndex(currentIndex)}
                        className={cn(
                          'w-full flex items-center gap-3 px-4 py-2 transition-colors',
                          isSelected ? 'bg-ws-accent-blue-bg' : 'hover:bg-ws-surface-secondary'
                        )}
                      >
                        <div className={cn(
                          'w-7 h-7 rounded-lg flex items-center justify-center shrink-0',
                          isSelected ? 'bg-ws-accent-blue-light' : 'bg-ws-surface-secondary'
                        )}>
                          <Icon className={cn(
                            'w-3.5 h-3.5',
                            isSelected ? 'text-ws-accent-blue' : 'text-ws-text-muted'
                          )} />
                        </div>
                        <div className="flex-1 text-left min-w-0">
                          <div className={cn(
                            'text-[13px]',
                            isSelected ? 'text-ws-accent-blue font-medium' : 'text-ws-text-primary'
                          )}>
                            {item.title}
                          </div>
                          {item.subtitle && (
                            <div className="text-[11px] text-ws-text-muted truncate">{item.subtitle}</div>
                          )}
                        </div>
                        {item.shortcut && (
                          <kbd className="kbd text-[9px]">{item.shortcut}</kbd>
                        )}
                        {isSelected && (
                          <CornerDownLeft className="w-3.5 h-3.5 text-ws-accent-blue shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}

              {flatItems.length === 0 && (
                <div className="px-4 py-8 text-center">
                  <Search className="w-8 h-8 text-ws-text-placeholder mx-auto mb-2" />
                  <p className="text-sm text-ws-text-muted">No results for "{query}"</p>
                  <p className="text-xs text-ws-text-placeholder mt-1">Try different keywords</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center gap-4 px-4 py-2 border-t border-ws-border-light bg-ws-surface-secondary/50">
              <div className="flex items-center gap-1.5">
                <ArrowUp className="w-3 h-3 text-ws-text-muted" />
                <ArrowDown className="w-3 h-3 text-ws-text-muted" />
                <span className="text-[10px] text-ws-text-muted">Navigate</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CornerDownLeft className="w-3 h-3 text-ws-text-muted" />
                <span className="text-[10px] text-ws-text-muted">Select</span>
              </div>
              <div className="flex items-center gap-1.5">
                <kbd className="kbd text-[8px] py-0">ESC</kbd>
                <span className="text-[10px] text-ws-text-muted">Close</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
