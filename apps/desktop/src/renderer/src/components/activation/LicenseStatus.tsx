import { cn } from '@/lib/utils';
import { Shield, AlertTriangle, Clock, CheckCircle2 } from 'lucide-react';
import type { LicenseState } from '@/stores/licenseStore';

interface LicenseStatusProps {
  state: LicenseState;
  expiresAt?: string;
  type?: string;
  compact?: boolean;
}

export function LicenseStatus({ state, expiresAt, type, compact }: LicenseStatusProps) {
  const config = getStatusConfig(state, expiresAt);

  if (compact) {
    return (
      <div className={cn('flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium', config.bgClass)}>
        <config.icon className={cn('w-3 h-3', config.textClass)} />
        <span className={config.textClass}>{config.label}</span>
      </div>
    );
  }

  return (
    <div className={cn(
      'p-3 rounded-lg border flex items-center gap-3',
      config.borderClass, config.bgClass
    )}>
      <config.icon className={cn('w-5 h-5 shrink-0', config.textClass)} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className={cn('text-sm font-semibold', config.textClass)}>{config.label}</span>
          {type && (
            <span className="text-xs px-1.5 py-0.5 rounded bg-axio-bg-secondary text-axio-text-muted font-mono">
              {type}
            </span>
          )}
        </div>
        {expiresAt && (
          <p className="text-xs text-axio-text-muted mt-0.5">
            Expires: {new Date(expiresAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
}

function getStatusConfig(state: LicenseState, expiresAt?: string) {
  // Check if expiring soon (< 30 days)
  const daysRemaining = expiresAt
    ? Math.ceil((new Date(expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : null;

  if (state === 'active' && daysRemaining !== null && daysRemaining < 30) {
    return {
      icon: Clock,
      label: `Expiring in ${daysRemaining}d`,
      textClass: 'text-axio-status-warning',
      bgClass: 'bg-axio-status-warning-dim/30',
      borderClass: 'border-axio-status-warning/20',
    };
  }

  const configs = {
    active: {
      icon: CheckCircle2,
      label: 'License Active',
      textClass: 'text-axio-status-success',
      bgClass: 'bg-axio-status-success-dim/30',
      borderClass: 'border-axio-status-success/20',
    },
    expired: {
      icon: AlertTriangle,
      label: 'License Expired',
      textClass: 'text-axio-status-error',
      bgClass: 'bg-axio-status-error-dim/30',
      borderClass: 'border-axio-status-error/20',
    },
    checking: {
      icon: Shield,
      label: 'Checking...',
      textClass: 'text-axio-text-muted',
      bgClass: 'bg-axio-bg-tertiary',
      borderClass: 'border-axio-border-subtle',
    },
    unactivated: {
      icon: Shield,
      label: 'Not Activated',
      textClass: 'text-axio-text-muted',
      bgClass: 'bg-axio-bg-tertiary',
      borderClass: 'border-axio-border-subtle',
    },
    activating: {
      icon: Shield,
      label: 'Activating...',
      textClass: 'text-axio-accent-blue',
      bgClass: 'bg-axio-status-info-dim/30',
      borderClass: 'border-axio-accent-blue/20',
    },
    error: {
      icon: AlertTriangle,
      label: 'License Error',
      textClass: 'text-axio-status-error',
      bgClass: 'bg-axio-status-error-dim/30',
      borderClass: 'border-axio-status-error/20',
    },
  };

  return configs[state] || configs.checking;
}
