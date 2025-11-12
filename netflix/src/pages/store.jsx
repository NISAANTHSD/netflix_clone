import { create } from 'zustand';   
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      user: null,
      theme: 'light',
      login: (username) => set({ user: username }),
      logout: () => set({ user: null }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    }),
    {
      name: 'netflix-store',
    }
  )
);

export default useStore;
