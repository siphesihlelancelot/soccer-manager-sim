/**
 * TranslationProvider wrapper - Client component
 */

'use client';

import { TranslationProvider } from '@/contexts/TranslationContext';
import { ReactNode } from 'react';

export function TranslationWrapper({ children }: { children: ReactNode }) {
  return <TranslationProvider>{children}</TranslationProvider>;
}