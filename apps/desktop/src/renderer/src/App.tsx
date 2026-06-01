import { useEffect, useState } from 'react';
import { useLicenseStore } from '@/stores/licenseStore';
import { useAuthStore } from '@/stores/authStore';
import { ActivationScreen } from '@/components/activation/ActivationScreen';
import { AppShell } from '@/components/shell/AppShell';
import { CommandPalette } from '@/components/command/CommandPalette';
import { useCommandStore } from '@/stores/commandStore';

export default function App() {
  const { state: licenseState, checkLicense } = useLicenseStore();
  const { setMockUser } = useAuthStore();
  const { toggle: toggleCommand } = useCommandStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      await checkLicense();
      setIsLoading(false);
    };
    init();
  }, [checkLicense]);

  // Set mock user when license becomes active
  useEffect(() => {
    if (licenseState === 'active') {
      setMockUser();
    }
  }, [licenseState, setMockUser]);

  // Global keyboard shortcut: Ctrl+K for command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        toggleCommand();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleCommand]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (licenseState !== 'active') {
    return <ActivationScreen />;
  }

  return (
    <>
      <AppShell />
      <CommandPalette />
    </>
  );
}

function LoadingScreen() {
  return (
    <div className="h-full w-full flex items-center justify-center bg-axio-bg-primary">
      <div className="flex flex-col items-center gap-4 animate-fade-in">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-axio-accent-blue to-axio-accent-cyan flex items-center justify-center animate-glow">
            <span className="text-white font-bold text-lg font-mono">AV</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-axio-accent-blue animate-pulse" />
          <div className="w-1.5 h-1.5 rounded-full bg-axio-accent-blue animate-pulse animation-delay-200" />
          <div className="w-1.5 h-1.5 rounded-full bg-axio-accent-blue animate-pulse animation-delay-400" />
        </div>
        <p className="text-axio-text-muted text-xs font-mono tracking-wider uppercase">
          Initializing Environment
        </p>
      </div>
    </div>
  );
}
