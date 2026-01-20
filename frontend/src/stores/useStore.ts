import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Branch, OrderFilter } from '../types';

interface AppState {
  // Current selected branch
  selectedBranch: Branch | null;
  setSelectedBranch: (branch: Branch | null) => void;

  // Sidebar collapsed state
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;

  // Order filters
  orderFilter: OrderFilter;
  setOrderFilter: (filter: Partial<OrderFilter>) => void;
  resetOrderFilter: () => void;

  // New orders notification
  newOrdersCount: number;
  setNewOrdersCount: (count: number) => void;

  // Sound settings
  soundEnabled: boolean;
  toggleSound: () => void;

  // Theme
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const defaultOrderFilter: OrderFilter = {
  page: 1,
  pageSize: 10,
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Branch
      selectedBranch: null,
      setSelectedBranch: (branch) => set({ selectedBranch: branch }),

      // Sidebar
      sidebarCollapsed: false,
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      // Order filter
      orderFilter: defaultOrderFilter,
      setOrderFilter: (filter) =>
        set((state) => ({
          orderFilter: { ...state.orderFilter, ...filter },
        })),
      resetOrderFilter: () => set({ orderFilter: defaultOrderFilter }),

      // New orders
      newOrdersCount: 0,
      setNewOrdersCount: (count) => set({ newOrdersCount: count }),

      // Sound
      soundEnabled: true,
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

      // Theme
      darkMode: false,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    {
      name: 'food-aggregator-storage',
      partialize: (state) => ({
        selectedBranch: state.selectedBranch,
        sidebarCollapsed: state.sidebarCollapsed,
        soundEnabled: state.soundEnabled,
        darkMode: state.darkMode,
      }),
    }
  )
);
