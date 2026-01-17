import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface RoleFilterState {
  selectedRoleId: string | null;
  setSelectedRole: (roleId: string | null) => void;
  clearFilter: () => void;
}

export const useRoleFilterStore = create<RoleFilterState>()(
  persist(
    (set) => ({
      selectedRoleId: null,
      setSelectedRole: (roleId) => set({ selectedRoleId: roleId }),
      clearFilter: () => set({ selectedRoleId: null }),
    }),
    {
      name: 'role-filter-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
