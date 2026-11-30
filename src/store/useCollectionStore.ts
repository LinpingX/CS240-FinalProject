import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CollectionState {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
  remove: (id: string) => void;
}

export const useCollectionStore = create<CollectionState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((state) => ({
          ids: state.ids.includes(id)
            ? state.ids.filter((item) => item !== id)
            : [...state.ids, id],
        })),
      has: (id) => get().ids.includes(id),
      remove: (id) =>
        set((state) => ({
          ids: state.ids.filter((item) => item !== id),
        })),
    }),
    {
      name: "kitchen-compass-collection",
    }
  )
);
 