import { useState, useEffect } from 'react';
import { 
  Search, Bell, MessageSquare, Sparkles, ChevronDown,
  Wifi, WifiOff, Minus, Square, X, Copy
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCommandStore } from '@/stores/commandStore';
import { useAuthStore } from '@/stores/authStore';
import { useWorkspaceStore } from '@/stores/workspaceStore';

export function MenuBar() {
  const { open: openCommand } = useCommandStore();
  const { user } = useAuthStore();
  const { openTab } = useWorkspaceStore();
  const [time, setTime] = useState(new Date());
  const [isMaximized, setIsMaximized] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    window.axiovital?.window.isMaximized().then(setIsMaximized).catch(() => {});
  }, []);

  const handleMinimize = () => window.axiovital?.window.minimize();
  const handleMaximize = async () => {
    await window.axiovital?.window.maximize();
    const maximized = await window.axiovital?.window.isMaximized();
    setIsMaximized(maximized);
  };
  const handleClose = () => window.axiovital?.window.close();

  const formattedTime = time.toLocaleTimeString('en-IN', { 
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true 
  });
  const formattedDate = time.toLocaleDateString('en-IN', { 
    day: 'numeric', month: 'short', year: 'numeric' 
  });

  return (
    <div className="h-12 bg-ws-surface border-b border-ws-border flex items-center px-4 gap-3 drag-region shrink-0 select-none">
      {/* Logo */}
      <div className="flex items-center gap-2.5 no-drag mr-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
          <span className="text-white font-bold text-xs font-mono">AV</span>
        </div>
        <div className="leading-none">
          <div className="text-sm font-bold text-ws-text-primary tracking-tight">AXIOVITAL</div>
          <div className="text-[9px] text-ws-text-muted tracking-wider">Provider Environment</div>
        </div>
      </div>

      {/* Search Bar */}
      <button
        onClick={openCommand}
        className="no-drag flex items-center gap-2 bg-ws-surface-secondary border border-ws-border rounded-lg
                   px-3 py-1.5 min-w-[340px] max-w-[480px] flex-1 hover:border-ws-accent-blue/30 transition-colors group"
      >
        <Search className="w-3.5 h-3.5 text-ws-text-muted group-hover:text-ws-text-secondary" />
        <span className="text-xs text-ws-text-placeholder flex-1 text-left">
          Search patients, providers, Axio ID, appointments, claims, referrals...
        </span>
        <kbd className="kbd">⌘K</kbd>
      </button>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Network Status */}
      <div className="no-drag flex items-center gap-2 px-3 py-1 rounded-lg bg-ws-surface-secondary border border-ws-border">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-medium text-ws-text-muted uppercase tracking-wider">Network Status</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-slow" />
          <span className="text-[11px] text-emerald-600 font-medium">All Systems Operational</span>
        </div>
      </div>

      {/* Live Time */}
      <div className="no-drag flex flex-col items-end px-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-medium text-ws-text-muted uppercase tracking-wider">Live Time</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-mono font-semibold text-ws-text-primary">{formattedTime}</span>
          <span className="text-[10px] text-ws-text-muted">{formattedDate}</span>
        </div>
      </div>

      {/* Separator */}
      <div className="w-px h-6 bg-ws-border mx-1" />

      {/* Action Icons */}
      <div className="no-drag flex items-center gap-1">
        {/* Alerts */}
        <button className="relative p-2 rounded-lg hover:bg-ws-surface-secondary transition-colors">
          <Bell className="w-4 h-4 text-ws-text-secondary" />
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] font-bold flex items-center justify-center">
            4
          </span>
        </button>

        {/* Messages */}
        <button className="relative p-2 rounded-lg hover:bg-ws-surface-secondary transition-colors">
          <MessageSquare className="w-4 h-4 text-ws-text-secondary" />
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-blue-500 rounded-full text-white text-[9px] font-bold flex items-center justify-center">
            2
          </span>
        </button>

        {/* AI Copilot */}
        <button className="p-2 rounded-lg hover:bg-ws-surface-secondary transition-colors">
          <Sparkles className="w-4 h-4 text-ws-accent-purple" />
        </button>
      </div>

      {/* Separator */}
      <div className="w-px h-6 bg-ws-border mx-1" />

      {/* User Profile */}
      <button 
        onClick={() => openTab('profile', 'Super Admin Profile', 'UserCheck')}
        className="no-drag flex items-center gap-2.5 px-2 py-1 rounded-lg hover:bg-ws-surface-secondary transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center text-white text-xs font-semibold">
          {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
        </div>
        <div className="text-left leading-tight hidden xl:block">
          <div className="text-xs font-semibold text-ws-text-primary">{user?.displayName || 'Dr. Rahul Verma'}</div>
          <div className="text-[10px] text-ws-text-muted">{user?.role === 'SUPER_ADMIN' ? 'Super Admin' : user?.role}</div>
        </div>
        <ChevronDown className="w-3 h-3 text-ws-text-muted hidden xl:block" />
      </button>

      {/* Window Controls */}
      <div className="no-drag flex items-center ml-2">
        <button onClick={handleMinimize} className="p-1.5 rounded hover:bg-ws-surface-secondary transition-colors">
          <Minus className="w-3.5 h-3.5 text-ws-text-muted" />
        </button>
        <button onClick={handleMaximize} className="p-1.5 rounded hover:bg-ws-surface-secondary transition-colors">
          {isMaximized ? <Copy className="w-3 h-3 text-ws-text-muted" /> : <Square className="w-3 h-3 text-ws-text-muted" />}
        </button>
        <button onClick={handleClose} className="p-1.5 rounded hover:bg-red-500 hover:text-white transition-colors">
          <X className="w-3.5 h-3.5 text-ws-text-muted" />
        </button>
      </div>
    </div>
  );
}
