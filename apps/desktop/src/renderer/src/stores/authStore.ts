import { create } from 'zustand';

interface AuthStore {
  isAuthenticated: boolean;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    displayName: string;
    role: string;
    avatarUrl?: string;
  } | null;

  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  setMockUser: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isAuthenticated: false,
  user: null,

  login: async (email: string, _password: string) => {
    // Phase 2: real authentication
    await new Promise((r) => setTimeout(r, 1000));
    set({
      isAuthenticated: true,
      user: {
        id: 'usr-001',
        email,
        firstName: 'Admin',
        lastName: 'User',
        displayName: 'Admin User',
        role: 'SUPER_ADMIN',
      },
    });
    return true;
  },

  logout: () => {
    set({ isAuthenticated: false, user: null });
  },

  setMockUser: () => {
    set({
      isAuthenticated: true,
      user: {
        id: 'usr-001',
        email: 'admin@axiovital.com',
        firstName: 'Dr. Priya',
        lastName: 'Sharma',
        displayName: 'Dr. Priya Sharma',
        role: 'SUPER_ADMIN',
        avatarUrl: undefined,
      },
    });
  },
}));
