import { ReactNode, useState } from 'react';
import { Eye, Code2 } from 'lucide-react';
import { CopyButton } from './CopyButton';
import clsx from 'clsx';

interface ComponentPreviewProps {
  children: ReactNode;
  title?: string;
  description?: string;
  code?: string;
}

export function ComponentPreview({
  children,
  title,
  description,
  code,
}: ComponentPreviewProps) {
  const [view, setView] = useState<'preview' | 'code'>('preview');

  return (
    <div className="mb-10">
      {title && (
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-text-primary tracking-tight">{title}</h2>
          {description && (
            <p className="text-sm text-text-tertiary mt-1">{description}</p>
          )}
        </div>
      )}
      <div className="rounded-2xl border border-border-primary overflow-hidden glow-hover">
        {/* Toolbar */}
        {code && (
          <div className="flex items-center justify-between px-4 py-2 border-b border-border-primary bg-bg-tertiary">
            <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-bg-tertiary">
              <button
                onClick={() => setView('preview')}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12px] font-medium transition-all duration-200',
                  view === 'preview'
                    ? 'bg-bg-secondary text-brand-primary shadow-sm'
                    : 'text-text-tertiary hover:text-text-secondary'
                )}
              >
                <Eye className="w-3 h-3" />
                Preview
              </button>
              <button
                onClick={() => setView('code')}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12px] font-medium transition-all duration-200',
                  view === 'code'
                    ? 'bg-bg-secondary text-brand-primary shadow-sm'
                    : 'text-text-tertiary hover:text-text-secondary'
                )}
              >
                <Code2 className="w-3 h-3" />
                Code
              </button>
            </div>
            {view === 'code' && <CopyButton text={code} />}
          </div>
        )}

        {/* Content */}
        {view === 'preview' ? (
          <div className="min-h-[200px] p-12 bg-bg-secondary flex items-center justify-center relative">
            {/* Subtle dot grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: 'radial-gradient(circle, #06b6d4 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
            <div className="relative w-full flex flex-wrap items-center justify-center gap-4">
              {children}
            </div>
          </div>
        ) : (
          <pre className="p-4 overflow-x-auto bg-bg-code" style={{ fontSize: '13px', lineHeight: '1.7' }}>
            <code className="text-[13px] font-mono text-text-primary">
              {code?.trim()}
            </code>
          </pre>
        )}
      </div>
    </div>
  );
}
