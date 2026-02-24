import { create } from "zustand";
import type { PrimaryItem } from "./schema";

interface PrimaryItemsState {
  items: PrimaryItem[];
  addItem: (item: PrimaryItem) => void;
  updateItem: (id: string, updates: Partial<Omit<PrimaryItem, "id">>) => void;
  removeItem: (id: string) => void;
}

export const usePrimaryItemsStore = create<PrimaryItemsState>((set) => ({
  items: [],
  addItem: (item) =>
    set((state) => ({
      items: [...state.items, item],
    })),
  updateItem: (id, updates) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    })),
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),
}));
