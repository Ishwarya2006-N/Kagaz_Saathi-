import { useCallback, useEffect, useState } from 'react';

export type StaticAppRoute =
  | '/'
  | '/schemes'
  | '/eligibility'
  | '/documents'
  | '/assistant'
  | '/apply'
  | '/help';

export type AppRoute =
  | StaticAppRoute
  | `/schemes/${string}`
  | `/apply/${string}`;

const STATIC_ROUTES = new Set<StaticAppRoute>([
  '/',
  '/schemes',
  '/eligibility',
  '/documents',
  '/assistant',
  '/apply',
  '/help',
]);

export function normalizeAppRoute(pathname: string): AppRoute {
  const pathOnly = pathname.split('?')[0] ?? pathname;
  const cleaned = pathOnly.replace(/\/+$/, '') || '/';
  if (STATIC_ROUTES.has(cleaned as StaticAppRoute)) {
    return cleaned as StaticAppRoute;
  }
  if (cleaned.startsWith('/schemes/')) {
    const slug = cleaned.slice('/schemes/'.length).trim();
    if (slug && !slug.includes('/')) {
      return `/schemes/${slug}`;
    }
  }
  if (cleaned.startsWith('/apply/')) {
    const slug = cleaned.slice('/apply/'.length).trim();
    if (slug && !slug.includes('/')) {
      return `/apply/${slug}`;
    }
  }
  return '/';
}

export function extractModeQuery(search: string): 'citizen' | 'helper' {
  const params = new URLSearchParams(search);
  return params.get('mode') === 'helper' ? 'helper' : 'citizen';
}

export function extractSchemeSlug(route: AppRoute): string | null {
  if (route.startsWith('/schemes/')) {
    return route.slice('/schemes/'.length);
  }
  return null;
}

export function extractApplySlug(route: AppRoute): string | null {
  if (route.startsWith('/apply/')) {
    return route.slice('/apply/'.length);
  }
  return null;
}

export function useAppRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? normalizeAppRoute(window.location.pathname)
      : '/',
  );
  const [initialApplyMode, setInitialApplyMode] = useState<'citizen' | 'helper'>(() =>
    typeof window !== 'undefined'
      ? extractModeQuery(window.location.search)
      : 'citizen',
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeAppRoute(window.location.pathname));
      setInitialApplyMode(extractModeQuery(window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (target: AppRoute, options?: { mode?: 'citizen' | 'helper' }) => {
      if (typeof window === 'undefined') return;
      const normalized = normalizeAppRoute(target);
      const nextMode = options?.mode ?? extractModeQuery(window.location.search);
      const querySuffix =
        normalized.startsWith('/apply') && options?.mode === 'helper'
          ? '?mode=helper'
          : '';
      const nextUrl = `${normalized}${querySuffix}`;
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setInitialApplyMode(
        options?.mode ?? (normalized.startsWith('/apply') ? nextMode : 'citizen'),
      );
      setRoute(normalized);
      if (typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [],
  );

  return { route, navigate, initialApplyMode };
}
