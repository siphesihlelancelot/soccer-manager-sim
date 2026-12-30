/**
 * Supabase client with Local Guest Mode fallback
 * Works 100% offline without .env keys - data persists in localStorage
 */

import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your_supabase') &&
    !supabaseUrl.includes('example') &&
    supabaseUrl.startsWith('http')
);

/**
 * Browser Supabase client (returns null if not configured - falls back to guest mode)
 */
export function createClient() {
  if (!isSupabaseConfigured || typeof window === 'undefined') {
    return null;
  }
  return createSupabaseClient(supabaseUrl, supabaseAnonKey);
}

/**
 * Server Supabase client (returns null if not configured)
 */
export function createServerClient() {
  if (!isSupabaseConfigured) {
    return null;
  }
  return createSupabaseClient(supabaseUrl, supabaseAnonKey);
}

/**
 * Guest mode storage key
 */
const GUEST_STORAGE_KEY = 'soccer_manager_guest_v1';

/**
 * Load guest state from localStorage
 */
export function loadGuestState(): any {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Save guest state to localStorage
 */
export function saveGuestState(state: any): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage may be disabled - silently fail
  }
}

/**
 * Clear guest state
 */
export function clearGuestState(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(GUEST_STORAGE_KEY);
  } catch {
    // ignore
  }
}