'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useSyncExternalStore,
} from 'react';
import { getClientBasePath, stripBasePath, withBasePath } from '@/lib/deploy-config';

type ThemeMode = 'light' | 'dark';

const themeListeners = new Set<() => void>();

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === 'unul-docs-theme') callback();
  };
  const mql =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null;
  const onMediaChange = () => {
    if (!window.localStorage.getItem('unul-docs-theme')) {
      document.documentElement.classList.toggle('dark', Boolean(mql?.matches));
      callback();
    }
  };
  window.addEventListener('storage', onStorage);
  mql?.addEventListener('change', onMediaChange);
  return () => {
    themeListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
    mql?.removeEventListener('change', onMediaChange);
  };
}

function getThemeSnapshot(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('unul-docs-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

function getServerThemeSnapshot(): ThemeMode {
  return 'light';
}

function setStoredTheme(next: ThemeMode) {
  window.localStorage.setItem('unul-docs-theme', next);
  document.documentElement.classList.toggle('dark', next === 'dark');
  themeListeners.forEach((cb) => cb());
}

// --- Zero-RSC Client Route Store (History API) ---
let activeLogicalPath: string | null = null;
const routeListeners = new Set<() => void>();

function notifyRouteListeners() {
  routeListeners.forEach((cb) => cb());
}

function subscribeRoute(callback: () => void) {
  routeListeners.add(callback);
  const onPopState = () => {
    activeLogicalPath = stripBasePath(window.location.pathname, getClientBasePath());
    notifyRouteListeners();
  };
  window.addEventListener('popstate', onPopState);
  return () => {
    routeListeners.delete(callback);
    window.removeEventListener('popstate', onPopState);
  };
}

function getRouteClientSnapshot(fallbackPath: string): string {
  if (typeof window === 'undefined') return fallbackPath;
  if (activeLogicalPath !== null) return activeLogicalPath;
  return stripBasePath(window.location.pathname, getClientBasePath());
}

export function usePortalRoutePath(initialPath: string): string {
  return useSyncExternalStore(
    subscribeRoute,
    () => getRouteClientSnapshot(initialPath),
    () => initialPath
  );
}

export function navigatePortal(to: string) {
  if (typeof window === 'undefined') return;
  const [rawPath, rawHash] = to.split('#');
  const basePath = getClientBasePath();
  const logical = stripBasePath(rawPath || '/', basePath);
  const targetUrl = withBasePath(logical, basePath) + (rawHash ? `#${rawHash}` : '');

  activeLogicalPath = logical;

  const currentUrl = window.location.pathname + window.location.hash;
  if (currentUrl !== targetUrl) {
    window.history.pushState({ logical }, '', targetUrl);
  }
  notifyRouteListeners();

  if (rawHash) {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(rawHash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

interface DocsAppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isAssistantOpen: boolean;
  openAssistant: (initialPrompt?: string) => void;
  closeAssistant: () => void;
  assistantDraft: string;
  setAssistantDraft: (value: string) => void;
  navigate: (to: string) => void;
  sandboxCodeOverride: { id: string; title: string; code: string } | null;
  clearSandboxCodeOverride: () => void;
  openPlaygroundWithCode: (payload: { id: string; title: string; code: string }) => void;
}

const DocsAppContext = createContext<DocsAppContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [assistantDraft, setAssistantDraft] = useState('');
  const [sandboxCodeOverride, setSandboxCodeOverride] = useState<{
    id: string;
    title: string;
    code: string;
  } | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = getThemeSnapshot() === 'light' ? 'dark' : 'light';
    setStoredTheme(next);
  }, []);

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const openAssistant = useCallback((initialPrompt?: string) => {
    if (initialPrompt) setAssistantDraft(initialPrompt);
    setIsAssistantOpen(true);
  }, []);

  const closeAssistant = useCallback(() => setIsAssistantOpen(false), []);

  const navigate = useCallback((to: string) => {
    navigatePortal(to);
  }, []);

  const clearSandboxCodeOverride = useCallback(() => {
    setSandboxCodeOverride(null);
  }, []);

  const openPlaygroundWithCode = useCallback(
    (payload: { id: string; title: string; code: string }) => {
      setSandboxCodeOverride(payload);
      navigatePortal('/playground');
    },
    []
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsAssistantOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <DocsAppContext.Provider
      value={{
        theme,
        toggleTheme,
        isSearchOpen,
        openSearch,
        closeSearch,
        isAssistantOpen,
        openAssistant,
        closeAssistant,
        assistantDraft,
        setAssistantDraft,
        navigate,
        sandboxCodeOverride,
        clearSandboxCodeOverride,
        openPlaygroundWithCode,
      }}
    >
      {children}
    </DocsAppContext.Provider>
  );
}

export function useDocsApp() {
  const ctx = useContext(DocsAppContext);
  if (!ctx) {
    throw new Error('useDocsApp must be used inside ThemeProvider');
  }
  return ctx;
}
