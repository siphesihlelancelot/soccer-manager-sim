'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  Mail, Users, Layout, Timer, Globe, Shield, DollarSign, LogOut, Menu, ChevronLeft, Play, Clock, Globe as GlobeIcon, UserCog
} from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';
import { Language } from '@/lib/translations';

const navItems = [
  { key: 'nav.inbox' as const, href: '/dashboard', icon: Mail, label: 'Dashboard' },
  { key: 'nav.squad' as const, href: '/squad', icon: Users, label: 'Squad' },
  { key: 'nav.tactics' as const, href: '/tactics', icon: Layout, label: 'Tactics' },
  { key: 'nav.training' as const, href: '/training', icon: Play, label: 'Training' },
  { key: 'nav.transfers' as const, href: '/transfers', icon: Globe, label: 'Transfers' },
  { key: 'nav.inbox' as const, href: '/inbox', icon: Mail, label: 'Inbox' },
  { key: 'nav.tactics' as const, href: '/coaching', icon: UserCog, label: 'Coaching' },
  { key: 'nav.leagues' as const, href: '/leagues', icon: Shield, label: 'Leagues' },
  { key: 'nav.finances' as const, href: '/finances', icon: DollarSign, label: 'Finances' },
  { key: 'nav.matchday' as const, href: '/matchday', icon: Clock, label: 'Matchday' },
];

export function Sidebar({ userId }: { userId?: string | null }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { t, language, setLanguage } = useTranslation()!;

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-full border-r border-slate-800 bg-slate-900/80 backdrop-blur-md z-40 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between h-16 px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-emerald-500 flex items-center justify-center text-white font-bold text-xs">
              SM
            </div>
            <span className="font-bold text-xl tracking-tight">{t('app.name')}</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          aria-label="Toggle sidebar"
        >
          {collapsed ? (
            <ChevronLeft className="w-5 h-5 text-slate-300" />
          ) : (
            <Menu className="w-5 h-5 text-slate-300" />
          )}
        </button>
      </div>

      <nav className="mt-4 space-y-1 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              {!collapsed && <span>{item.label || t(item.key)}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Language Selector */}
      <div className="mt-auto px-4 pb-4">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50">
          <GlobeIcon className="w-4 h-4 text-slate-400" />
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value as Language)}
            className="w-full bg-transparent text-xs text-slate-200 focus:outline-none focus:text-emerald-400 cursor-pointer"
          >
            <option value="en">{t('lang.switch_to_english')}</option>
            <option value="ru">{t('lang.switch_to_russian')}</option>
          </select>
        </div>
      </div>

      <div className="absolute bottom-0 w-full px-4 pb-6">
        <button
          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors"
        >
          {userId ? (
            <>
              <span>{t('nav.signed_in')}</span>
            </>
          ) : (
            <>
              <span>{t('nav.guest_mode')}</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}