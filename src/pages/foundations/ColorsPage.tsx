import { CodeBlock } from '@/components/docs/CodeBlock';

export function ColorsPage() {
  const cssVariables = `/* Dark Theme */
:root[data-theme="dark"] {
  --bg-primary: #000000;
  --bg-secondary: #0D1424;
  --bg-tertiary: #0A0F1A;
  --text-primary: #E5E7EB;
  --text-secondary: #9CA3AF;
  --brand-primary: #06B6D4;
  --brand-secondary: #22D3EE;
}

/* Light Theme */
:root[data-theme="light"] {
  --bg-primary: #F8FAFC;
  --bg-secondary: #F1F5F9;
  --bg-tertiary: #E2E8F0;
  --text-primary: #0F172A;
  --text-secondary: #475569;
  --brand-primary: #0891B2;
  --brand-secondary: #06B6D4;
}`;

  const usage = `/* CSS */
.my-component {
  background: var(--bg-primary);
  color: var(--text-primary);
  border-color: var(--brand-primary);
}

/* Tailwind */
<div className="bg-bg-primary text-text-primary border-brand-primary">
  Content
</div>`;

  const colorPalette = {
    background: [
      { name: 'bg-primary', dark: '#000000', light: '#F8FAFC', desc: 'Main background (Pure Black)' },
      { name: 'bg-secondary', dark: '#0D1424', light: '#F1F5F9', desc: 'Card / panel surfaces (Deep Navy)' },
      { name: 'bg-tertiary', dark: '#0A0F1A', light: '#E2E8F0', desc: 'Input fields, code blocks' },
      { name: 'bg-elevated', dark: '#0D1424', light: '#FFFFFF', desc: 'Elevated elements' },
    ],
    text: [
      { name: 'text-primary', dark: '#E5E7EB', light: '#0F172A', desc: 'Primary text (Silver Cloud)' },
      { name: 'text-secondary', dark: '#9CA3AF', light: '#475569', desc: 'Secondary text' },
      { name: 'text-tertiary', dark: '#6B7280', light: '#94A3B8', desc: 'Tertiary text' },
      { name: 'text-disabled', dark: '#374151', light: '#CBD5E1', desc: 'Disabled text' },
    ],
    border: [
      { name: 'border-primary', dark: 'rgba(255,255,255,0.06)', light: 'rgba(15,23,42,0.08)', desc: 'Primary border (Glass)' },
      { name: 'border-hover', dark: 'rgba(6,182,212,0.20)', light: 'rgba(6,182,212,0.25)', desc: 'Hover border (Cyan tint)' },
      { name: 'border-focus', dark: '#06B6D4', light: '#0891B2', desc: 'Focus border (Electric Cyan)' },
    ],
    brand: [
      { name: 'brand-primary', dark: '#06B6D4', light: '#0891B2', desc: 'Electric Cyan — primary accent' },
      { name: 'brand-success', dark: '#A3E635', light: '#65A30D', desc: 'Functional Lime — success' },
      { name: 'brand-warning', dark: '#FBBF24', light: '#D97706', desc: 'Amber — warning' },
      { name: 'brand-error', dark: '#F87171', light: '#DC2626', desc: 'Logic Red — error' },
    ],
  };

  return (
    <div className="max-w-5xl">
      <h1 className="text-4xl font-bold text-text-primary tracking-tight mb-4">Colors</h1>
      <p className="text-lg text-text-secondary mb-12">
        ComponentHub의 색상 시스템은 CSS Variables를 기반으로 하며, 다크/라이트 테마를 완벽하게 지원합니다.
      </p>

      {/* Background Colors */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-text-primary mb-4">
          Background Colors
        </h2>
        <div className="grid gap-4">
          {colorPalette.background.map((color) => (
            <div
              key={color.name}
              className="p-4 rounded-xl border border-border-primary flex items-center justify-between"
            >
              <div className="flex items-center gap-4 flex-1">
                <div
                  className="w-16 h-16 rounded-xl border border-border-primary"
                  style={{ background: `var(--${color.name})` }}
                />
                <div>
                  <code className="text-sm font-mono text-brand-secondary">
                    --{color.name}
                  </code>
                  <p className="text-sm text-text-secondary mt-1">{color.desc}</p>
                </div>
              </div>
              <div className="flex gap-4 text-xs font-mono">
                <div>
                  <span className="text-text-tertiary">Dark: </span>
                  <span className="text-text-primary">{color.dark}</span>
                </div>
                <div>
                  <span className="text-text-tertiary">Light: </span>
                  <span className="text-text-primary">{color.light}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Text Colors */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-text-primary mb-4">
          Text Colors
        </h2>
        <div className="grid gap-4">
          {colorPalette.text.map((color) => (
            <div
              key={color.name}
              className="p-4 rounded-xl border border-border-primary flex items-center justify-between"
            >
              <div className="flex items-center gap-4 flex-1">
                <div
                  className="w-16 h-16 rounded-xl border border-border-primary flex items-center justify-center text-2xl font-bold"
                  style={{ color: `var(--${color.name})`, background: 'var(--bg-secondary)' }}
                >
                  Aa
                </div>
                <div>
                  <code className="text-sm font-mono text-brand-secondary">
                    --{color.name}
                  </code>
                  <p className="text-sm text-text-secondary mt-1">{color.desc}</p>
                </div>
              </div>
              <div className="flex gap-4 text-xs font-mono">
                <div>
                  <span className="text-text-tertiary">Dark: </span>
                  <span className="text-text-primary">{color.dark}</span>
                </div>
                <div>
                  <span className="text-text-tertiary">Light: </span>
                  <span className="text-text-primary">{color.light}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Border Colors */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-text-primary mb-4">
          Border Colors
        </h2>
        <div className="grid gap-4">
          {colorPalette.border.map((color) => (
            <div
              key={color.name}
              className="p-4 rounded-xl border border-border-primary flex items-center justify-between"
            >
              <div className="flex items-center gap-4 flex-1">
                <div
                  className="w-16 h-16 rounded-xl border-4"
                  style={{ borderColor: `var(--${color.name})`, background: 'var(--bg-secondary)' }}
                />
                <div>
                  <code className="text-sm font-mono text-brand-secondary">
                    --{color.name}
                  </code>
                  <p className="text-sm text-text-secondary mt-1">{color.desc}</p>
                </div>
              </div>
              <div className="flex gap-4 text-xs font-mono">
                <div>
                  <span className="text-text-tertiary">Dark: </span>
                  <span className="text-text-primary">{color.dark}</span>
                </div>
                <div>
                  <span className="text-text-tertiary">Light: </span>
                  <span className="text-text-primary">{color.light}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Colors */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-text-primary mb-4">
          Brand Colors
        </h2>
        <div className="grid gap-4">
          {colorPalette.brand.map((color) => (
            <div
              key={color.name}
              className="p-4 rounded-xl border border-border-primary flex items-center justify-between"
            >
              <div className="flex items-center gap-4 flex-1">
                <div
                  className="w-16 h-16 rounded-xl"
                  style={{ background: `var(--${color.name})` }}
                />
                <div>
                  <code className="text-sm font-mono text-brand-secondary">
                    --{color.name}
                  </code>
                  <p className="text-sm text-text-secondary mt-1">{color.desc}</p>
                </div>
              </div>
              <div className="flex gap-4 text-xs font-mono">
                <div>
                  <span className="text-text-tertiary">Dark: </span>
                  <span className="text-text-primary">{color.dark}</span>
                </div>
                <div>
                  <span className="text-text-tertiary">Light: </span>
                  <span className="text-text-primary">{color.light}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CSS Variables */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-text-primary mb-4">
          CSS Variables
        </h2>
        <p className="text-text-secondary mb-4">
          모든 색상은 CSS 커스텀 속성(변수)으로 정의되어 있습니다.
        </p>
        <CodeBlock code={cssVariables} language="css" />
      </section>

      {/* Usage */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-text-primary mb-4">
          Usage
        </h2>
        <p className="text-text-secondary mb-4">
          CSS 또는 Tailwind 클래스를 통해 색상을 사용할 수 있습니다.
        </p>
        <CodeBlock code={usage} language="css" />
      </section>
    </div>
  );
}
