/* ═══════════════════════════════════════════════════════
   ThemeProvider — initializes theme from localStorage
   ═══════════════════════════════════════════════════════ */

'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/lib/store';

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const setTheme = useThemeStore((s) => s.setTheme);

  useEffect(() => {
    const saved = localStorage.getItem('cuet-theme') as 'dark' | 'light' | null;
    const theme = saved || 'light';
    setTheme(theme);
  }, [setTheme]);

  return <>{children}</>;
}
