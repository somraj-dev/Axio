import { create } from 'zustand';

export type LicenseState = 'checking' | 'unactivated' | 'activating' | 'active' | 'expired' | 'error';

interface LicenseData {
  key: string;
  organizationId: string;
  organizationName: string;
  tenantSlug: string;
  type: string;
  status: string;
  maxDevices: number;
  activeDevices: number;
  activatedAt: string;
  expiresAt: string;
}

interface LicenseStore {
  state: LicenseState;
  data: LicenseData | null;
  error: string | null;

  checkLicense: () => Promise<void>;
  activate: (orgId: string, productKey: string, adminEmail: string) => Promise<boolean>;
  deactivate: () => Promise<void>;
  setState: (state: LicenseState) => void;
}

export const useLicenseStore = create<LicenseStore>((set) => ({
  state: 'checking',
  data: null,
  error: null,

  checkLicense: async () => {
    try {
      const stored = await window.axiovital.license.getStored();
      if (stored && stored.key) {
        // Check if expired
        const expiry = new Date(stored.expiresAt);
        if (expiry < new Date()) {
          set({ state: 'expired', data: stored, error: 'License has expired' });
        } else {
          set({ state: 'active', data: stored, error: null });
        }
      } else {
        set({ state: 'unactivated', data: null, error: null });
      }
    } catch {
      set({ state: 'unactivated', data: null, error: null });
    }
  },

  activate: async (orgId: string, productKey: string, adminEmail: string) => {
    set({ state: 'activating', error: null });

    try {
      // Simulate license server validation (Phase 2 will connect to real server)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Validate key format
      const keyPattern = /^AXV-(TRL|PRO|ENT)-\d{4}-[A-Z0-9]{5,10}$/;
      if (!keyPattern.test(productKey)) {
        set({ state: 'error', error: 'Invalid product key format. Expected: AXV-{TYPE}-{YEAR}-{CODE}' });
        return false;
      }

      const hardwareId = await window.axiovital.system.getHardwareId();

      // Call NestJS License Server (use 127.0.0.1 to avoid IPv6 localhost resolution issues)
      const response = await fetch('http://127.0.0.1:3001/license/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: productKey,
          hardwareId,
          hostname: orgId // Currently passing orgId as hostname just for tracking
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        set({ state: 'error', error: errorData.message || 'Validation failed' });
        return false;
      }

      const { license, tenant } = await response.json();

      const licenseData: LicenseData = {
        key: license.key,
        organizationId: tenant.id,
        organizationName: tenant.name,
        tenantSlug: orgId,
        type: license.plan,
        status: 'ACTIVE',
        maxDevices: license.maxDevices,
        activeDevices: 1, // simplified for now
        activatedAt: new Date().toISOString(),
        expiresAt: license.expiresAt,
      };

      await window.axiovital.license.store(licenseData);
      set({ state: 'active', data: licenseData, error: null });
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Activation failed';
      set({ state: 'error', error: message });
      return false;
    }
  },

  deactivate: async () => {
    await window.axiovital.license.clear();
    set({ state: 'unactivated', data: null, error: null });
  },

  setState: (state: LicenseState) => set({ state }),
}));
