import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ShoppingState {
  checked: string[]
  toggleItem: (ingredientKey: string) => void
  setChecked: (ingredientKey: string, isChecked: boolean) => void
  clearChecked: () => void
}

export const useShoppingStore = create<ShoppingState>()(
  persist(
    (set) => ({
      checked: [],
      toggleItem: (ingredientKey: string) =>
        set((state) => {
          const exists = state.checked.includes(ingredientKey)
          return {
            checked: exists
              ? state.checked.filter((item) => item !== ingredientKey)
              : [...state.checked, ingredientKey],
          }
        }),
      setChecked: (ingredientKey: string, isChecked: boolean) =>
        set((state) => {
          const exists = state.checked.includes(ingredientKey)
          if (isChecked && !exists) {
            return { checked: [...state.checked, ingredientKey] }
          }
          if (!isChecked && exists) {
            return {
              checked: state.checked.filter((item) => item !== ingredientKey),
            }
          }
          return state
        }),
      clearChecked: () => set({ checked: [] }),
    }),
    {
      name: 'kitchen-compass-shopping',
      partialize: (state) => ({ checked: state.checked }),
    },
  ),
)
