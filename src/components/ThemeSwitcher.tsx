import { useEffect } from 'react'
import { applyThemeToDocument, useThemeStore } from '../store/useThemeStore'

interface ThemeSwitcherProps {
  className?: string
}

/**
 * ปุ่มสลับธีม Light / Dark ผ่าน DaisyUI data-theme
 */
export function ThemeSwitcher({ className = '' }: ThemeSwitcherProps) {
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)

  useEffect(() => {
    applyThemeToDocument(theme)
  }, [theme])

  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? 'สลับเป็นธีมสว่าง (Light mode)' : 'สลับเป็นธีมมืด (Dark mode)'}
      className={`btn btn-ghost btn-sm min-h-11 gap-2 border border-base-300 px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`.trim()}
    >
      <span aria-hidden="true" className="text-base leading-none">
        {isDark ? '☀️' : '🌙'}
      </span>
      <span className="text-xs font-medium sm:text-sm">
        {isDark ? 'โหมดสว่าง' : 'โหมดมืด'}
      </span>
    </button>
  )
}

export default ThemeSwitcher
