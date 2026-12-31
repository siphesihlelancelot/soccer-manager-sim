/**
 * TranslationProvider wrapper - Client component
 */

'use client';

import { TranslationProvider } from '@/contexts/TranslationContext';
import { ReactNode, useEffect } from 'react';
import { useGameStore } from '@/store/useGameStore';

function GameBootstrap() {
  const clubs = useGameStore((s) => s.clubs);
  const leagues = useGameStore((s) => s.leagues);
  const initGame = useGameStore((s) => s.initGame);
  const ensureWorldMeta = useGameStore((s) => s.ensureWorldMeta);
  const isLoading = useGameStore((s) => s.isLoading);

  useEffect(() => {
    if (!isLoading && (!clubs || clubs.length === 0)) {
      initGame();
      return;
    }
    if (clubs && clubs.length > 0 && (!leagues || leagues.length === 0)) {
      ensureWorldMeta();
    }
  }, [clubs, leagues, initGame, ensureWorldMeta, isLoading]);

  return null;
}

export function TranslationWrapper({ children }: { children: ReactNode }) {
  return (
    <TranslationProvider>
      <GameBootstrap />
      {children}
    </TranslationProvider>
  );
}