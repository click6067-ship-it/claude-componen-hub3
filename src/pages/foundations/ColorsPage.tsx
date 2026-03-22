import { CodeBlock } from '@/components/docs/CodeBlock';

export function ColorsPage() {
  const cssVariables = `/* Dark Theme */
:root[data-theme="dark"] {
  --bg-primary: #09090B;
  --bg-secondary: #111113;
  --text-primary: #FAFAFA;
  --text-secondary: #A1A1AA;
  --brand-primary: #818CF8;
}

/* Light Theme */
:root[data-theme="light"] {
  --bg-primary: #FFFFFF;
  --bg-secondary: #FAFAFA;
  --text-primary: #09090B;
  --text-secondary: #52525B;
  --brand-primary: #6366F1;
}`;

  const usage = `/* CSS */
.my-component {
  background: var(--bg-primary);
  color: var(--text-primary);
}

/* Tailwind */
<div className="bg-bg-primary text-text-primary">
  Content
</div>`;

  const colorPalette = {
    background: [
      { name: 'bg-primary', dark: '#09090B', light: '#FFFFFF', desc: 'Main background' },
      { name: 'bg-secondary', dark: '#111113', light: '#FAFAFA', desc: 'Secondary background' },
      { name: 'bg-tertiary', dark: '#18181B', light: '#F4F4F5', desc: 'Tertiary background' },
      { name: 'bg-elevated', dark: '#1C1C1F', light: '#FFFFFF', desc: 'Elevated elements' },
    ],
    text: [
      { name: 'text-primary', dark: '#FAFAFA', light: '#09090B', desc: 'Primary text' },
      { name: 'text-secondary', dark: '#A1A1AA', light: '#52525B', desc: 'Secondary text' },
      { name: 'text-tertiary', dark: '#71717A', light: '#A1A1AA', desc: 'Tertiary text' },
      { name: 'text-disabled', dark: '#3F3F46', light: '#D4D4D8', desc: 'Disabled text' },
    ],
    border: [
      { name: 'border-primary', dark: 'rgba(255,255,255,0.08)', light: 'rgba(0,0,0,0.08)', desc: 'Primary border' },
      { name: 'border-hover', dark: 'rgba(255,255,255,0.14)', light: 'rgba(0,0,0,0.15)', desc: 'Hover border' },
      { name: 'border-focus', dark: '#818CF8', light: '#6366F1', desc: 'Focus border' },
    ],
    brand: [
      { name: 'brand-primary', dark: '#818CF8', light: '#6366F1', desc: 'Primary brand color' },
      { name: 'brand-success', dark: '#34D399', light: '#059669', desc: 'Success color' },
      { name: 'brand-warning', dark: '#FBBF24', light: '#D97706', desc: 'Warning color' },
      { name: 'brand-error', dark: '#F87171', light: '#DC2626', desc: 'Error color' },
    ],
  };

  const renderSection = (title: string, colors: typeof colorPalette.background, type: 'bg' | 'text' | 'border' | 'brand') => (
    <section className="mb-14">
      <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">{title}</h2>
      <div className="grid gap-3">
        {colors.map((color) => (
          <div
            key={color.name}
            className="p-4 rounded-xl border border-border-primary flex items-center justify-between hover:border-border-hover transition-colors"
          >
            <div className="flex items-center gap-4 flex-1">
              <div
                className="w-12 h-12 rounded-xl border border-border-primary flex-shrink-0"
                style={{
                  background: type === 'bg' || type === 'brand'
                    ? `var(--${color.name})`
                    : 'var(--bg-secondary)',
                  color: type === 'text' ? `var(--${color.name})` : undefined,
                  borderColor: type === 'border' ? `var(--${color.name})` : undefined,
                  borderWidth: type === 'border' ? '3px' : undefined,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: type === 'text' ? '16px' : undefined,
                  fontWeight: type === 'text' ? 700 : undefined,
                }}
              >
                {type === 'text' && 'Aa'}
              </div>
              <div>
                <code className="text-[13px] font-mono text-brand-primary font-medium">
                  --{color.name}
                </code>
                <p className="text-[13px] text-text-tertiary mt-0.5">{color.desc}</p>
              </div>
            </div>
            <div className="flex gap-5 text-[12px] font-mono text-text-tertiary">
              <div>
                <span className="text-text-disabled">Dark </span>
                <span className="text-text-secondary">{color.dark}</span>
              </div>
              <div>
                <span className="text-text-disabled">Light </span>
                <span className="text-text-secondary">{color.light}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Colors</h1>
      <p className="text-text-secondary mb-12">
        CSS variable-based color system with full dark/light theme support.
      </p>

      {renderSection('Background Colors', colorPalette.background, 'bg')}
      {renderSection('Text Colors', colorPalette.text, 'text')}
      {renderSection('Border Colors', colorPalette.border, 'border')}
      {renderSection('Brand Colors', colorPalette.brand, 'brand')}

      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">CSS Variables</h2>
        <p className="text-sm text-text-secondary mb-5">
          All colors are defined as CSS custom properties.
        </p>
        <CodeBlock code={cssVariables} language="css" />
      </section>

      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Usage</h2>
        <p className="text-sm text-text-secondary mb-5">
          Use colors via CSS variables or Tailwind utility classes.
        </p>
        <CodeBlock code={usage} language="css" />
      </section>
    </div>
  );
}
