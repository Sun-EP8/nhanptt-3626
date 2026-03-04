import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User, Session } from '@supabase/supabase-js';

interface AuthState {
  session: Session | null;
  user: User | null;
  isInitialized: boolean;
  setSession: (session: Session | null) => void;
  setUser: (user: User | null) => void;
  setIsInitialized: (isInitialized: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      user: null,
      isInitialized: false,

      setSession: (session) => set({ session }),
      setUser: (user) => set({ user }),
      setIsInitialized: (isInitialized) => set({ isInitialized }),
      
      logout: () => {
        set({ session: null, user: null, isInitialized: true });
        localStorage.removeItem('ameecine-auth-storage'); 
      },
    }),
    {
      name: 'ameecine-auth-storage',
      storage: createJSONStorage(() => localStorage),
      
      partialize: (state) => ({ 
        session: state.session, 
        user: state.user 
      }),
    }
  )
);
