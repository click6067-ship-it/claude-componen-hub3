import { CodeBlock } from '@/components/docs/CodeBlock';

export function SpacingPage() {
  const usage = `/* CSS */
.my-component {
  padding: 1rem; /* 16px */
  margin-bottom: 1.5rem; /* 24px */
  gap: 0.5rem; /* 8px */
}

/* Tailwind */
<div className="p-4 mb-6 gap-2">
  Content
</div>`;

  const spacingScale = [
    { name: '0', value: '0px', rem: '0' },
    { name: '1', value: '4px', rem: '0.25rem' },
    { name: '2', value: '8px', rem: '0.5rem' },
    { name: '3', value: '12px', rem: '0.75rem' },
    { name: '4', value: '16px', rem: '1rem' },
    { name: '5', value: '20px', rem: '1.25rem' },
    { name: '6', value: '24px', rem: '1.5rem' },
    { name: '8', value: '32px', rem: '2rem' },
    { name: '10', value: '40px', rem: '2.5rem' },
    { name: '12', value: '48px', rem: '3rem' },
    { name: '16', value: '64px', rem: '4rem' },
    { name: '20', value: '80px', rem: '5rem' },
    { name: '24', value: '96px', rem: '6rem' },
  ];

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Spacing</h1>
      <p className="text-text-secondary mb-12">
        A consistent 4px-based spacing system for visual harmony.
      </p>

      {/* Spacing Scale */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">Spacing Scale</h2>
        <p className="text-sm text-text-secondary mb-6">
          All spacing values are multiples of 4px, ensuring visual consistency.
        </p>
        <div className="space-y-2">
          {spacingScale.map((space) => (
            <div key={space.name} className="p-4 rounded-xl border border-border-primary hover:border-border-hover transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <code className="text-[13px] font-mono text-brand-primary font-semibold w-6">{space.name}</code>
                  <span className="text-sm text-text-secondary">{space.value}</span>
                  <span className="text-[12px] text-text-tertiary">({space.rem})</span>
                </div>
                <div className="flex gap-3 text-[11px] font-mono text-text-disabled">
                  <span>p-{space.name}</span>
                  <span>m-{space.name}</span>
                  <span>gap-{space.name}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="bg-brand-primary/60 rounded-md"
                  style={{ width: space.value, height: '20px', minWidth: '2px' }}
                />
                <span className="text-[11px] text-text-disabled">{space.value}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Padding Examples */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">Padding Examples</h2>
        <div className="space-y-3">
          {[
            { cls: 'p-2', label: 'p-2 (8px)' },
            { cls: 'p-4', label: 'p-4 (16px)' },
            { cls: 'p-6', label: 'p-6 (24px)' },
            { cls: 'p-8', label: 'p-8 (32px)' },
          ].map((item) => (
            <div key={item.cls} className="border border-border-primary rounded-xl">
              <div className={`${item.cls} bg-bg-secondary rounded-xl`}>
                <div className="bg-brand-primary/10 text-text-primary text-sm rounded-lg px-3 py-2">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Margin Examples */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">Margin Examples</h2>
        <div className="p-6 rounded-2xl border border-border-primary bg-bg-secondary">
          <div className="space-y-0">
            {[
              { cls: 'mb-2', label: 'mb-2 (8px)' },
              { cls: 'mb-4', label: 'mb-4 (16px)' },
              { cls: 'mb-6', label: 'mb-6 (24px)' },
              { cls: 'mb-8', label: 'mb-8 (32px)' },
            ].map((item) => (
              <div key={item.cls} className={`${item.cls} p-3 bg-brand-primary/10 text-text-primary text-sm rounded-lg`}>
                {item.label}
              </div>
            ))}
            <div className="p-3 bg-brand-primary/10 text-text-primary text-sm rounded-lg">
              Last item (no margin)
            </div>
          </div>
        </div>
      </section>

      {/* Gap Examples */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">Gap Examples</h2>
        <div className="space-y-4">
          {[
            { cls: 'gap-2', label: 'gap-2 (8px)' },
            { cls: 'gap-4', label: 'gap-4 (16px)' },
            { cls: 'gap-6', label: 'gap-6 (24px)' },
          ].map((item) => (
            <div key={item.cls} className="p-6 rounded-2xl border border-border-primary bg-bg-secondary">
              <p className="text-[12px] text-text-tertiary mb-3 font-medium">{item.label}</p>
              <div className={`flex ${item.cls}`}>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex-1 p-3 bg-brand-primary/10 text-text-primary text-sm text-center rounded-lg">
                    Item {i}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Common Patterns */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-5 tracking-tight">Common Patterns</h2>
        <div className="space-y-3">
          {[
            {
              title: 'Component Spacing',
              items: [
                'Button padding: px-5 py-2.5 (20px x 10px)',
                'Input padding: px-4 py-2.5 (16px x 10px)',
                'Card padding: p-6 (24px)',
              ],
            },
            {
              title: 'Section Spacing',
              items: [
                'Between sections: mb-14 (56px)',
                'Between elements: mb-4 or mb-5 (16-20px)',
                'Between paragraphs: mb-4 (16px)',
              ],
            },
            {
              title: 'Layout Spacing',
              items: [
                'Page padding: px-6 lg:px-10 py-10 lg:py-12',
                'Grid gap: gap-3 or gap-4 (12-16px)',
                'Container max-width: max-w-4xl (896px)',
              ],
            },
          ].map((section) => (
            <div key={section.title} className="p-5 rounded-xl border border-border-primary">
              <h3 className="text-sm font-semibold text-text-primary mb-3">{section.title}</h3>
              <ul className="text-sm text-text-secondary space-y-1.5">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-text-tertiary mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Usage</h2>
        <CodeBlock code={usage} language="css" />
      </section>
    </div>
  );
}
