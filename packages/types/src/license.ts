export enum LicenseType {
  TRIAL = 'TRIAL',
  PROFESSIONAL = 'PROFESSIONAL',
  ENTERPRISE = 'ENTERPRISE',
}

export enum LicenseStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  SUSPENDED = 'SUSPENDED',
  PENDING = 'PENDING',
  TRIAL = 'TRIAL',
}

export interface License {
  id: string;
  key: string;
  type: LicenseType;
  status: LicenseStatus;
  organizationId: string;
  maxDevices: number;
  activeDevices: number;
  issuedAt: string;
  expiresAt: string;
  features: string[];
}

export interface LicenseActivationRequest {
  organizationId: string;
  productKey: string;
  adminEmail: string;
  hardwareFingerprint: string;
  deviceName: string;
}

export interface LicenseActivationResponse {
  success: boolean;
  license?: License;
  tenant?: string;
  error?: string;
  activationToken?: string;
}

export interface LicenseValidationResult {
  valid: boolean;
  license?: License;
  daysRemaining?: number;
  error?: string;
}
