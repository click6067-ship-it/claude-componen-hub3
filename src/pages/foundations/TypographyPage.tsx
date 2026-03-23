import { CodeBlock } from '@/components/docs/CodeBlock';

export function TypographyPage() {
  const fontStack = `/* Body & UI */
font-family: 'Inter', system-ui, -apple-system,
  BlinkMacSystemFont, 'Segoe UI', sans-serif;`;

  const monoStack = `/* Code & Technical */
font-family: 'JetBrains Mono', ui-monospace,
  'SF Mono', Monaco, 'Cascadia Code', monospace;`;

  const usage = `/* CSS */
h1 {
  font-size: 2.25rem; /* 36px */
  font-weight: 700;
  line-height: 1.25;
}

/* Tailwind */
<h1 className="text-4xl font-bold leading-tight">
  Heading
</h1>`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Typography</h1>
      <p className="text-text-secondary mb-12">
        Clean sans-serif for readability and sharp monospaced fonts for a high-end developer aesthetic.
      </p>

      {/* Font Families */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">Font Families</h2>
        <div className="space-y-4">
          <div className="p-6 rounded-2xl border border-border-primary glass-card">
            <span className="text-[11px] font-semibold text-brand-primary uppercase tracking-wider mb-3 block">Inter — Body & UI</span>
            <p className="text-2xl text-text-primary mb-5 tracking-tight">
              The quick brown fox jumps over the lazy dog
            </p>
            <CodeBlock code={fontStack} language="css" />
          </div>

          <div className="p-6 rounded-2xl border border-border-primary glass-card">
            <span className="text-[11px] font-semibold text-brand-primary uppercase tracking-wider mb-3 block">JetBrains Mono — Code & Technical</span>
            <p className="text-2xl text-text-primary mb-5 font-mono">
              The quick brown fox jumps over the lazy dog
            </p>
            <CodeBlock code={monoStack} language="css" />
          </div>
        </div>
      </section>

      {/* Font Sizes */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">Font Sizes</h2>
        <div className="space-y-2">
          {[
            { cls: 'text-xs', label: 'text-xs (12px)', rem: '0.75rem' },
            { cls: 'text-sm', label: 'text-sm (14px)', rem: '0.875rem' },
            { cls: 'text-base', label: 'text-base (16px)', rem: '1rem' },
            { cls: 'text-lg', label: 'text-lg (18px)', rem: '1.125rem' },
            { cls: 'text-xl', label: 'text-xl (20px)', rem: '1.25rem' },
            { cls: 'text-2xl', label: 'text-2xl (24px)', rem: '1.5rem' },
            { cls: 'text-3xl', label: 'text-3xl (30px)', rem: '1.875rem' },
            { cls: 'text-4xl', label: 'text-4xl (36px)', rem: '2.25rem' },
          ].map((item) => (
            <div key={item.cls} className="p-4 rounded-xl border border-border-primary flex items-center justify-between hover:border-border-hover transition-colors">
              <span className={`${item.cls} text-text-primary`}>{item.label}</span>
              <code className="text-[12px] font-mono text-text-tertiary">{item.rem}</code>
            </div>
          ))}
        </div>
      </section>

      {/* Font Weights */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">Font Weights</h2>
        <div className="space-y-2">
          {[
            { cls: 'font-normal', label: 'Regular (400)', tw: 'font-normal' },
            { cls: 'font-medium', label: 'Medium (500)', tw: 'font-medium' },
            { cls: 'font-semibold', label: 'Semibold (600)', tw: 'font-semibold' },
            { cls: 'font-bold', label: 'Bold (700)', tw: 'font-bold' },
          ].map((item) => (
            <div key={item.cls} className="p-4 rounded-xl border border-border-primary flex items-center justify-between hover:border-border-hover transition-colors">
              <span className={`text-lg ${item.cls} text-text-primary`}>{item.label}</span>
              <code className="text-[12px] font-mono text-text-tertiary">{item.tw}</code>
            </div>
          ))}
        </div>
      </section>

      {/* Line Heights */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">Line Heights</h2>
        <div className="space-y-4">
          {[
            { cls: 'leading-tight', label: 'Tight (1.25)', tw: 'leading-tight' },
            { cls: 'leading-normal', label: 'Normal (1.5)', tw: 'leading-normal' },
            { cls: 'leading-relaxed', label: 'Relaxed (1.625)', tw: 'leading-relaxed' },
          ].map((item) => (
            <div key={item.cls} className="p-5 rounded-xl border border-border-primary">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-text-primary">{item.label}</span>
                <code className="text-[12px] font-mono text-text-tertiary">{item.tw}</code>
              </div>
              <p className={`${item.cls} text-text-secondary text-sm`}>
                The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Scale in Action */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">Typography Scale</h2>
        <div className="p-8 rounded-2xl border border-border-primary glass-card space-y-3">
          <h1 className="text-4xl font-bold text-text-primary tracking-tight">Heading 1</h1>
          <h2 className="text-3xl font-semibold text-text-primary tracking-tight">Heading 2</h2>
          <h3 className="text-2xl font-semibold text-text-primary">Heading 3</h3>
          <h4 className="text-xl font-semibold text-text-primary">Heading 4</h4>
          <p className="text-base text-text-secondary leading-relaxed">
            Body text uses text-base (16px) with relaxed line height for comfortable reading.
          </p>
          <p className="text-sm text-text-tertiary">
            Small text uses text-sm (14px) for captions and secondary information.
          </p>
          <code className="text-[13px] font-mono text-brand-primary bg-bg-secondary px-2.5 py-1 rounded-lg inline-block border border-border-primary">
            Code uses JetBrains Mono
          </code>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Usage</h2>
        <CodeBlock code={usage} language="css" />
      </section>
    </div>
  );
}
