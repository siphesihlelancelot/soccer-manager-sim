/**
 * Root Layout - Soccer Manager Simulation
 * Dark tactical dashboard theme
 */

import type { Metadata } from 'next';
import { Sidebar } from '@/components/Sidebar';
import { TranslationWrapper } from '@/components/TranslationWrapper';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'Soccer Manager Simulation',
  description: 'Football Manager inspired online soccer management game',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full bg-slate-950 text-slate-100 antialiased selection:bg-emerald-500 selection:text-white">
        <TranslationWrapper>
          <div className="football-bg">
            <div className="pitch-line" />
            <div className="pitch-line two" />
            <div className="ball" style={{left:'8%', animationDuration:'18s', animationDelay:'0s'}}>⚽</div>
            <div className="ball" style={{left:'22%', animationDuration:'24s', animationDelay:'4s'}}>⚽</div>
            <div className="ball" style={{left:'45%', animationDuration:'20s', animationDelay:'2s'}}>⚽</div>
            <div className="ball" style={{left:'68%', animationDuration:'26s', animationDelay:'6s'}}>⚽</div>
            <div className="ball" style={{left:'85%', animationDuration:'22s', animationDelay:'1s'}}>⚽</div>
          </div>
          <div className="flex h-screen overflow-hidden relative z-10">
            <Sidebar userId={null} />
            <main className="flex-1 overflow-y-auto bg-slate-950/50 p-6 md:p-8 lg:p-12">
              {children}
            </main>
          </div>
        </TranslationWrapper>
      </body>
    </html>
  );
}