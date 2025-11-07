'use client';

import { createContext, useContext, useRef } from 'react';
import { useStore } from 'zustand';
import { createAppStore } from '@/lib/store';

const StoreContext = createContext(null);

export function AppStoreProvider({ children }) {
  const storeRef = useRef();

  if (!storeRef.current) {
    storeRef.current = createAppStore();
  }

  return <StoreContext.Provider value={storeRef.current}>{children}</StoreContext.Provider>;
}

export function useAppStore(selector) {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('useAppStore must be used within an AppStoreProvider');
  }
  return useStore(store, selector);
}

