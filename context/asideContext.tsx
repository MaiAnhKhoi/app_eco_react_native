import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type AsideContextValue = {
  isOpen: boolean;
  openAside: () => void;
  closeAside: () => void;
};

const AsideContext = createContext<AsideContextValue | null>(null);

export function AsideProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openAside = useCallback(() => setIsOpen(true), []);
  const closeAside = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, openAside, closeAside }),
    [isOpen, openAside, closeAside]
  );

  return (
    <AsideContext.Provider value={value}>{children}</AsideContext.Provider>
  );
}

export function useAside(): AsideContextValue {
  const ctx = useContext(AsideContext);
  if (!ctx) {
    throw new Error("useAside cần bọc trong AsideProvider");
  }
  return ctx;
}
