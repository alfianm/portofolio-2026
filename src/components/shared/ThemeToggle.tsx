import { useTheme } from '~/components/theme/ThemeProvider'
import { Button } from '~/components/ui/button'
import { MoonIcon, SunIcon } from './Icons'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
      title={isDark ? 'Mode terang' : 'Mode gelap'}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </Button>
  )
}
