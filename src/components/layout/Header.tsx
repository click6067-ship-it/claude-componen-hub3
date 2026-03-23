import { useState, useEffect } from 'react';
import { Menu, Search, ExternalLink } from 'lucide-react';
import { SearchModal } from '../search/SearchModal';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 h-16 z-[300] border-b border-border-primary"
        style={{
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        }}
      >
        <div className="h-full px-5 flex items-center justify-between max-w-full">
          {/* Left: Mobile Menu + Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={onMenuClick}
              className="lg:hidden w-9 h-9 flex items-center justify-center hover:bg-bg-hover rounded-xl transition-colors"
              aria-label="Toggle menu"
            >
              <Menu className="w-[18px] h-[18px] text-text-secondary" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-cyan-400 flex items-center justify-center shadow-cyan">
                <span className="text-white text-xs font-bold">Y</span>
              </div>
              <span className="text-[15px] font-semibold text-text-primary tracking-tight">
                Component<span className="text-brand-primary">Hub</span>
              </span>
            </div>
          </div>

          {/* Center: Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <button
              onClick={() => setSearchOpen(true)}
              className="relative w-full h-9 pl-9 pr-14 rounded-xl bg-bg-hover border border-border-primary text-left text-text-tertiary hover:border-border-hover hover:bg-bg-active transition-all duration-200 focus:outline-none"
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" />
              <span className="text-[13px]">Search...</span>
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-medium text-text-disabled bg-bg-tertiary rounded-md border border-border-primary">
                {isMac ? '⌘K' : 'Ctrl K'}
              </kbd>
            </button>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(true)}
              className="md:hidden w-9 h-9 flex items-center justify-center hover:bg-bg-hover rounded-xl transition-colors"
              aria-label="Search"
            >
              <Search className="w-[18px] h-[18px] text-text-tertiary" />
            </button>
            <a
              href="https://yongha-kim-frontier.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center hover:bg-bg-hover rounded-xl transition-colors group"
              aria-label="Portfolio Home"
              title="Visit Portfolio"
            >
              <ExternalLink className="w-[18px] h-[18px] text-text-tertiary group-hover:text-brand-primary transition-colors" />
            </a>
          </div>
        </div>
      </header>
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
