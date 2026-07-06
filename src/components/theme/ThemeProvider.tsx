import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

type Theme = 'dark' | 'light'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  toggleTheme: () => {},
  setTheme: () => {},
})

/** Script inline yang dijalankan sebelum paint untuk mencegah FOUC + mismatch hydration. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?(t==='dark'):true;var c=document.documentElement.classList;if(d)c.add('dark');else c.remove('dark');}catch(e){document.documentElement.classList.add('dark');}})();`

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Default 'dark' agar cocok dengan themeInitScript saat SSR/first paint.
  const [theme, setThemeState] = useState<Theme>('dark')

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark')
    setThemeState(isDark ? 'dark' : 'light')
  }, [])

  const setTheme = useCallback((next: Theme) => {
    const root = document.documentElement
    root.classList.toggle('dark', next === 'dark')
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* ignore */
    }
    setThemeState(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark')
  }, [setTheme])

  const value = useMemo(
    () => ({ theme, toggleTheme, setTheme }),
    [theme, toggleTheme, setTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
