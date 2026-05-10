import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="w-10 h-10 rounded-lg backdrop-blur-sm bg-white/5 border border-white/10 flex items-center justify-center hover:bg-bg-hover hover:border-brand-primary/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-200"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-text-secondary hover:text-brand-secondary transition-colors" />
      ) : (
        <Moon className="w-5 h-5 text-text-secondary hover:text-brand-secondary transition-colors" />
      )}
    </button>
  );
}
