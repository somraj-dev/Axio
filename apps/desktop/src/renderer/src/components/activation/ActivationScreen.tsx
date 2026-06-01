import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLicenseStore } from '@/stores/licenseStore';
import { Shield, KeyRound, Building2, Mail, AlertCircle, CheckCircle2, Loader2, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ActivationScreen() {
  const { state, error, activate } = useLicenseStore();
  const [orgId, setOrgId] = useState('');
  const [productKey, setProductKey] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [step, setStep] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [step]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await activate(orgId, productKey, adminEmail);
  };

  const canProceed = () => {
    if (step === 0) return orgId.trim().length >= 3;
    if (step === 1) return /^AXV-(TRL|PRO|ENT)-\d{4}-[A-Z0-9]{5,10}$/.test(productKey);
    if (step === 2) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail);
    return false;
  };

  const nextStep = () => {
    if (canProceed() && step < 2) setStep(step + 1);
  };

  const isActivating = state === 'activating';
  const isError = state === 'error';

  return (
    <div className="h-full w-full flex bg-axio-bg-primary overflow-hidden">
      {/* Title bar drag region */}
      <div className="absolute top-0 left-0 right-0 h-[var(--titlebar-height)] drag-region z-50" />

      {/* Left Panel - Branding */}
      <div className="hidden lg:flex w-[45%] relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-axio-accent-blue/20 via-axio-bg-primary to-axio-accent-indigo/10" />
        <div className="absolute inset-0 bg-gradient-mesh" />

        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-axio-accent-blue to-axio-accent-cyan flex items-center justify-center shadow-glow-blue">
                <span className="text-white font-bold text-lg font-mono">AV</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-axio-text-primary tracking-tight">AxioVital</h1>
                <p className="text-xs text-axio-accent-cyan font-mono tracking-wider">PROVIDER ENVIRONMENT</p>
              </div>
            </div>

            {/* Tagline */}
            <h2 className="text-3xl font-bold text-axio-text-primary leading-tight mb-4">
              Healthcare Operations
              <br />
              <span className="text-gradient">Command Center</span>
            </h2>
            <p className="text-axio-text-secondary text-sm leading-relaxed max-w-md mb-10">
              Enterprise-grade workstation for healthcare providers. Real-time analytics,
              intelligent workflows, and unified operations management.
            </p>

            {/* Feature list */}
            <div className="space-y-4">
              {[
                { icon: '◆', text: 'Multi-window workspace environment' },
                { icon: '◆', text: 'Real-time operational analytics' },
                { icon: '◆', text: 'Enterprise security & compliance' },
                { icon: '◆', text: 'Cloud-synchronized data platform' },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-axio-accent-blue text-xs">{feature.icon}</span>
                  <span className="text-axio-text-secondary text-sm">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Version */}
          <div className="absolute bottom-8 left-16">
            <p className="text-axio-text-muted text-xs font-mono">v0.1.0 • Build 2026.05</p>
          </div>
        </div>
      </div>

      {/* Right Panel - Activation Form */}
      <div className="flex-1 flex items-center justify-center px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md"
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-5 h-5 text-axio-accent-blue" />
            <h2 className="text-lg font-semibold text-axio-text-primary">Activate License</h2>
          </div>
          <p className="text-axio-text-muted text-sm mb-8">
            Enter your organization credentials to activate the environment.
          </p>

          {/* Step Indicator */}
          <div className="flex items-center gap-2 mb-8">
            {['Organization', 'License Key', 'Admin'].map((label, i) => (
              <div key={i} className="flex items-center gap-2 flex-1">
                <div className={cn(
                  'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-semibold transition-all duration-300',
                  i < step ? 'bg-axio-status-success text-white' :
                  i === step ? 'bg-axio-accent-blue text-white shadow-glow-blue' :
                  'bg-axio-bg-tertiary text-axio-text-muted'
                )}>
                  {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                </div>
                <span className={cn(
                  'text-xs hidden sm:block transition-colors',
                  i === step ? 'text-axio-text-primary' : 'text-axio-text-muted'
                )}>
                  {label}
                </span>
                {i < 2 && <ChevronRight className="w-3 h-3 text-axio-text-muted mx-1" />}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {step === 0 && (
                <StepContainer key="step-0">
                  <InputField
                    ref={inputRef}
                    icon={<Building2 className="w-4 h-4" />}
                    label="Organization ID"
                    placeholder="apollo-india"
                    value={orgId}
                    onChange={setOrgId}
                    hint="Lowercase alphanumeric with hyphens"
                    disabled={isActivating}
                  />
                </StepContainer>
              )}
              {step === 1 && (
                <StepContainer key="step-1">
                  <InputField
                    ref={inputRef}
                    icon={<KeyRound className="w-4 h-4" />}
                    label="Product Key"
                    placeholder="AXV-PRO-2026-A1B2C"
                    value={productKey}
                    onChange={(v) => setProductKey(v.toUpperCase())}
                    hint="Format: AXV-{TYPE}-{YEAR}-{CODE}"
                    disabled={isActivating}
                    mono
                  />
                </StepContainer>
              )}
              {step === 2 && (
                <StepContainer key="step-2">
                  <InputField
                    ref={inputRef}
                    icon={<Mail className="w-4 h-4" />}
                    label="Admin Email"
                    placeholder="admin@hospital.org"
                    value={adminEmail}
                    onChange={setAdminEmail}
                    hint="Primary administrator email"
                    disabled={isActivating}
                    type="email"
                  />
                </StepContainer>
              )}
            </AnimatePresence>

            {/* Error */}
            <AnimatePresence>
              {isError && error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 p-3 rounded-lg bg-axio-status-error-dim/50 border border-axio-status-error/20 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-axio-status-error mt-0.5 shrink-0" />
                  <p className="text-sm text-axio-status-error">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 mt-8">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  disabled={isActivating}
                  className="px-4 py-2.5 rounded-lg border border-axio-border-default text-axio-text-secondary
                           hover:bg-axio-bg-hover hover:text-axio-text-primary transition-all text-sm"
                >
                  Back
                </button>
              )}

              {step < 2 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!canProceed()}
                  className={cn(
                    'flex-1 py-2.5 rounded-lg font-medium text-sm transition-all duration-200',
                    canProceed()
                      ? 'bg-axio-accent-blue text-white hover:bg-axio-accent-blue-glow shadow-glow-blue'
                      : 'bg-axio-bg-tertiary text-axio-text-muted cursor-not-allowed'
                  )}
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!canProceed() || isActivating}
                  className={cn(
                    'flex-1 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2',
                    canProceed() && !isActivating
                      ? 'bg-gradient-to-r from-axio-accent-blue to-axio-accent-indigo text-white hover:shadow-glow-blue'
                      : 'bg-axio-bg-tertiary text-axio-text-muted cursor-not-allowed'
                  )}
                >
                  {isActivating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Activating...
                    </>
                  ) : (
                    <>
                      <Shield className="w-4 h-4" />
                      Activate License
                    </>
                  )}
                </button>
              )}
            </div>
          </form>

          {/* Footer hint */}
          <p className="text-axio-text-muted text-xs mt-8 text-center">
            Need a license? Contact{' '}
            <span className="text-axio-accent-blue">sales@axiovital.com</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function StepContainer({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface InputFieldProps {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  disabled?: boolean;
  type?: string;
  mono?: boolean;
  ref?: React.Ref<HTMLInputElement>;
}

function InputField({ icon, label, placeholder, value, onChange, hint, disabled, type = 'text', mono, ref }: InputFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-axio-text-secondary mb-2">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-axio-text-muted">
          {icon}
        </div>
        <input
          ref={ref}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            'w-full pl-10 pr-4 py-3 rounded-lg border bg-axio-bg-secondary text-axio-text-primary',
            'placeholder:text-axio-text-muted/50 transition-all duration-200',
            'border-axio-border-default focus:border-axio-accent-blue focus:ring-1 focus:ring-axio-accent-blue/30',
            'disabled:opacity-50',
            mono && 'font-mono tracking-wider'
          )}
        />
      </div>
      {hint && (
        <p className="mt-1.5 text-xs text-axio-text-muted">{hint}</p>
      )}
    </div>
  );
}
