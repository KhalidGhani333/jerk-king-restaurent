"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

interface OrderingContextValue {
  isOpen: boolean;
  presetLocationId?: string;
  openOrdering: (locationId?: string) => void;
  closeOrdering: () => void;
}

const OrderingContext = createContext<OrderingContextValue | null>(null);

export function OrderingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetLocationId, setPresetLocationId] = useState<string | undefined>();

  const openOrdering = useCallback((locationId?: string) => {
    setPresetLocationId(locationId);
    setIsOpen(true);
  }, []);

  const closeOrdering = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, presetLocationId, openOrdering, closeOrdering }),
    [isOpen, presetLocationId, openOrdering, closeOrdering]
  );

  return (
    <OrderingContext.Provider value={value}>{children}</OrderingContext.Provider>
  );
}

export function useOrdering() {
  const ctx = useContext(OrderingContext);
  if (!ctx) throw new Error("useOrdering must be used within OrderingProvider");
  return ctx;
}
