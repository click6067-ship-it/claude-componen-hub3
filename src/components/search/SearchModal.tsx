import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

interface SearchItem {
  id: string;
  label: string;
  path: string;
  category: string;
}

const searchItems: SearchItem[] = [
  { id: 'intro', label: 'Introduction', path: '/', category: 'Getting Started' },
  { id: 'install', label: 'Installation', path: '/installation', category: 'Getting Started' },
  { id: 'quick', label: 'Quick Start', path: '/quick-start', category: 'Getting Started' },
  { id: 'colors', label: 'Colors', path: '/foundations/colors', category: 'Foundations' },
  { id: 'typography', label: 'Typography', path: '/foundations/typography', category: 'Foundations' },
  { id: 'spacing', label: 'Spacing', path: '/foundations/spacing', category: 'Foundations' },
  { id: 'button', label: 'Button', path: '/components/button', category: 'Components' },
  { id: 'input', label: 'Input', path: '/components/input', category: 'Components' },
  { id: 'card', label: 'Card', path: '/components/card', category: 'Components' },
  { id: 'checkbox', label: 'Checkbox', path: '/components/checkbox', category: 'Components' },
  { id: 'switch', label: 'Switch', path: '/components/switch', category: 'Components' },
  { id: 'badge', label: 'Badge', path: '/components/badge', category: 'Components' },
  { id: 'avatar', label: 'Avatar', path: '/components/avatar', category: 'Components' },
  { id: 'tabs', label: 'Tabs', path: '/components/tabs', category: 'Components' },
  { id: 'breadcrumb', label: 'Breadcrumb', path: '/components/breadcrumb', category: 'Components' },
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const filteredItems = query
    ? searchItems.filter((item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    )
    : searchItems;

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, SearchItem[]>);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, filteredItems.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
        e.preventDefault();
        navigate(filteredItems[selectedIndex].path);
        onClose();
        setQuery('');
        setSelectedIndex(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, navigate, onClose]);

  const handleItemClick = (path: string) => {
    navigate(path);
    onClose();
    setQuery('');
    setSelectedIndex(0);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[998] transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-start justify-center pt-[15vh] z-[999] pointer-events-none">
        <div
          className="w-full max-w-lg mx-4 border border-border-primary rounded-2xl shadow-xl overflow-hidden pointer-events-auto animate-scale-in"
          style={{
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: '0 0 40px rgba(6, 182, 212, 0.06), 0 24px 48px -12px rgba(0, 0, 0, 0.8)',
          }}
        >
          {/* Search Input */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-border-primary">
            <Search className="w-4 h-4 text-brand-primary flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              placeholder="Search components, pages..."
              className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none"
            />
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center hover:bg-bg-hover rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5 text-text-tertiary" />
            </button>
          </div>

          {/* Results */}
          <div className="max-h-[360px] overflow-y-auto">
            {filteredItems.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-sm text-text-tertiary">No results found</p>
              </div>
            ) : (
              <div className="py-2">
                {Object.entries(groupedItems).map(([category, items]) => (
                  <div key={category} className="mb-2">
                    <div className="px-5 py-1.5 text-[11px] font-semibold text-text-disabled uppercase tracking-wider">
                      {category}
                    </div>
                    {items.map((item) => {
                      const globalIndex = filteredItems.findIndex((i) => i.id === item.id);
                      const isSelected = globalIndex === selectedIndex;

                      return (
                        <button
                          key={item.id}
                          onClick={() => handleItemClick(item.path)}
                          className={clsx(
                            'w-full px-5 py-2.5 flex items-center justify-between text-left transition-colors duration-100',
                            isSelected
                              ? 'bg-brand-primary/8 text-text-primary'
                              : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                          )}
                        >
                          <span className="text-sm font-medium">{item.label}</span>
                          {isSelected && <ArrowRight className="w-3.5 h-3.5 text-brand-primary" />}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-2.5 border-t border-border-primary flex items-center justify-between text-[11px] text-text-disabled">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <kbd className="px-1 py-0.5 rounded bg-bg-tertiary border border-border-primary font-mono text-[10px]">↑↓</kbd>
                Navigate
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="px-1 py-0.5 rounded bg-bg-tertiary border border-border-primary font-mono text-[10px]">↵</kbd>
                Select
              </span>
            </div>
            <span className="flex items-center gap-1.5">
              <kbd className="px-1 py-0.5 rounded bg-bg-tertiary border border-border-primary font-mono text-[10px]">esc</kbd>
              Close
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
