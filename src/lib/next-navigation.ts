import { useMemo } from 'react';

export function useRouter() {
  return useMemo(
    () => ({
      push: (url: string) => {
        if (typeof window !== 'undefined') {
          window.location.href = url;
        }
      },
      replace: (url: string) => {
        if (typeof window !== 'undefined') {
          window.location.replace(url);
        }
      },
      back: () => {
        if (typeof window !== 'undefined') {
          window.history.back();
        }
      },
      prefetch: () => {},
      refresh: () => {
        if (typeof window !== 'undefined') {
          window.location.reload();
        }
      },
    }),
    [],
  );
}

export function usePathname(): string {
  if (typeof window !== 'undefined') {
    return window.location.pathname;
  }
  return '/';
}

export function useSearchParams(): URLSearchParams {
  if (typeof window !== 'undefined') {
    return new URLSearchParams(window.location.search);
  }
  return new URLSearchParams();
}
