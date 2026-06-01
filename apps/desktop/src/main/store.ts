import Store from 'electron-store';

interface StoreSchema {
  license: {
    key: string;
    organizationId: string;
    tenantSlug: string;
    activationToken: string;
    activatedAt: string;
    expiresAt: string;
    type: string;
    status: string;
  } | null;
  windowState: {
    width: number;
    height: number;
    x: number | undefined;
    y: number | undefined;
    isMaximized: boolean;
  };
  preferences: Record<string, unknown>;
}

let store: any;

export function initStore(): void {
  const StoreClass = (Store as any).default || Store;
  store = new StoreClass({
    name: 'axiovital-config',
    defaults: {
      license: null,
      windowState: {
        width: 1440,
        height: 900,
        x: undefined,
        y: undefined,
        isMaximized: true,
      },
      preferences: {},
    },
    encryptionKey: 'axiovital-provider-env-2026',
  });
}

export function getStore(): Store<StoreSchema> {
  if (!store) {
    initStore();
  }
  return store;
}
