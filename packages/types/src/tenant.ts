export interface Tenant {
  id: string;
  slug: string;
  name: string;
  logoUrl?: string;
  address?: TenantAddress;
  departments: Department[];
  branches: Branch[];
  settings: TenantSettings;
  createdAt: string;
  updatedAt: string;
}

export interface TenantAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  headOfDepartment?: string;
  staffCount: number;
  isActive: boolean;
}

export interface Branch {
  id: string;
  name: string;
  code: string;
  address: TenantAddress;
  isHeadquarters: boolean;
  isActive: boolean;
}

export interface TenantSettings {
  timezone: string;
  currency: string;
  dateFormat: string;
  language: string;
  theme: 'dark' | 'light' | 'system';
  features: Record<string, boolean>;
}
