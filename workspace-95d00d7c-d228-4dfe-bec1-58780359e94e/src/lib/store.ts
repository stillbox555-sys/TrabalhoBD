import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  currentSection: 'dashboard' | 'curiosities' | 'quiz' | 'ranking';
  login: (user: User) => void;
  logout: () => void;
  setSection: (section: AppState['currentSection']) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: false,
  currentSection: 'dashboard',
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false, currentSection: 'dashboard' }),
  setSection: (currentSection) => set({ currentSection }),
}));
