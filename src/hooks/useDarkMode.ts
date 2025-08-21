import { useState, useEffect } from 'react';

export function useDarkMode(): boolean {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    const updateTheme = (e: MediaQueryListEvent) => {
      setIsDark(e.matches);
    };

    const mediaQuery: MediaQueryList = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDark(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateTheme);

    return () => {
      mediaQuery.removeEventListener('change', updateTheme);
    };
  }, []);

  return isDark;
}
