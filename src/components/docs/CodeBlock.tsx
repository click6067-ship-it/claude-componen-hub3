import { useState } from 'react';
import { CopyButton } from './CopyButton';
import clsx from 'clsx';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
}

interface CodeTabsProps {
  tabs: Array<{
    label: string;
    code: string;
    language?: string;
  }>;
}

const languageLabels: Record<string, string> = {
  tsx: 'TSX',
  jsx: 'JSX',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  css: 'CSS',
  html: 'HTML',
  bash: 'Terminal',
  shell: 'Terminal',
};

export function CodeBlock({
  code,
  language,
  title,
  showLineNumbers = false,
}: CodeBlockProps) {
  const lines = code.trim().split('\n');
  const langLabel = language ? languageLabels[language] || language.toUpperCase() : null;

  return (
    <div className="rounded-xl border border-border-primary bg-bg-code overflow-hidden">
      {(title || langLabel) && (
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border-primary bg-bg-tertiary">
          <span className="text-[11px] font-medium text-text-tertiary uppercase tracking-wider">
            {title || langLabel}
          </span>
          <CopyButton text={code} />
        </div>
      )}
      <div className="relative">
        {!title && !langLabel && (
          <div className="absolute top-3 right-3 z-10">
            <CopyButton text={code} />
          </div>
        )}
        <pre className="p-4 overflow-x-auto" style={{ fontSize: '13px', lineHeight: '1.7' }}>
          <code className="text-[13px] font-mono text-text-primary">
            {showLineNumbers ? (
              <div className="flex">
                <div className="select-none pr-4 text-text-disabled border-r border-border-primary mr-4 text-right" style={{ minWidth: '2rem' }}>
                  {lines.map((_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>
                <div className="flex-1">
                  {lines.map((line, i) => (
                    <div key={i}>{line || ' '}</div>
                  ))}
                </div>
              </div>
            ) : (
              code.trim()
            )}
          </code>
        </pre>
      </div>
    </div>
  );
}

export function CodeTabs({ tabs }: CodeTabsProps) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="rounded-xl border border-border-primary overflow-hidden bg-bg-code">
      <div className="flex items-center justify-between px-2 py-1.5 bg-bg-tertiary border-b border-border-primary">
        <div className="flex gap-0.5">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={clsx(
                'px-3.5 py-1.5 text-[12px] font-medium rounded-lg transition-all duration-200',
                activeTab === index
                  ? 'bg-bg-secondary text-text-primary shadow-sm'
                  : 'text-text-tertiary hover:text-text-secondary'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="pr-1">
          <CopyButton text={tabs[activeTab].code} />
        </div>
      </div>
      <div className="relative">
        <pre className="p-4 overflow-x-auto" style={{ fontSize: '13px', lineHeight: '1.7' }}>
          <code className="text-[13px] font-mono text-text-primary">
            {tabs[activeTab].code.trim()}
          </code>
        </pre>
      </div>
    </div>
  );
}
