import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-bg-hover transition-all duration-200 group"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-[18px] h-[18px] text-text-tertiary group-hover:text-text-primary transition-colors" />
      ) : (
        <Moon className="w-[18px] h-[18px] text-text-tertiary group-hover:text-text-primary transition-colors" />
      )}
    </button>
  );
}
