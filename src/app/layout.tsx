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
          <div className="flex h-screen overflow-hidden">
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