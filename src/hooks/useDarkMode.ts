import { useLayoutEffect, useState } from 'react';

const STORAGE_KEY = '500-dark-mode';

export function useDarkMode() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem(STORAGE_KEY) === 'true'
  );

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem(STORAGE_KEY, String(darkMode));
  }, [darkMode]);

  return [darkMode, () => setDarkMode((current) => !current)] as const;
}
