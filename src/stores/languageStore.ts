import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface LanguageState {
  language: string;
  setLanguage: (lang: string) => void;
}
export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'en-US',
      setLanguage: (language) => {
        set({ language });
        localStorage.setItem('ameecine_language', language);
      },
    }),
    {
      name: 'language-storage',
    }
  )
);
