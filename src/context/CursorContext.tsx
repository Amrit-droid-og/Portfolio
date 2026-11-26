'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';

type CursorVariant = 'default' | 'hover' | 'text' | 'hidden';

interface CursorContextValue {
  cursorVariant: CursorVariant;
  enterHover: () => void;
  leaveHover: () => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default');

  const enterHover = useCallback(() => {
    setCursorVariant('hover');
  }, []);

  const leaveHover = useCallback(() => {
    setCursorVariant('default');
  }, []);

  return (
    <CursorContext.Provider value={{ cursorVariant, enterHover, leaveHover }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor(): CursorContextValue {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error('useCursor must be used within a CursorProvider');
  }
  return context;
}

export default CursorContext;
