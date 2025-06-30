// src/store/tabBadge.store.ts
import { create } from 'zustand';

type TabBadgeStore = {
  badges: { [tabKey: string]: number };
  setBadge: (tabKey: string, count: number) => void;
};

export const useBottomTabBarBadgeStore = create<TabBadgeStore>((set) => ({
  badges: {},
  setBadge: (tabKey, count) =>
    set((state) => ({
      badges: {
        ...state.badges,
        [tabKey]: count,
      },
    })),
}));
