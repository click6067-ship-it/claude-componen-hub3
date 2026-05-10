import { Button } from '@/components/ui/Button';
import { ComponentPreview } from '@/components/docs/ComponentPreview';
import { CodeTabs } from '@/components/docs/CodeBlock';
import { PropsTable } from '@/components/docs/PropsTable';

export function ButtonPage() {
  const buttonProps = [
    { name: 'variant', type: "'primary' | 'secondary' | 'ghost'", default: "'primary'", description: 'The visual style of the button.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The size of the button.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the button is disabled.' },
    { name: 'children', type: 'ReactNode', description: 'The content displayed inside the button.' },
  ];

  const usageCode = `import { Button } from '@/components/ui/Button';

function MyComponent() {
  return (
    <Button variant="primary" size="md">
      Click me
    </Button>
  );
}`;

  const variantsCode = `// Primary Button — Electric Cyan
<Button variant="primary">Primary Button</Button>

// Secondary Button — Glass outline
<Button variant="secondary">Secondary Button</Button>

// Ghost Button — Transparent
<Button variant="ghost">Ghost Button</Button>`;

  const sizesCode = `// Small
<Button size="sm">Small Button</Button>

// Medium (default)
<Button size="md">Medium Button</Button>

// Large
<Button size="lg">Large Button</Button>`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Button</h1>
      <p className="text-text-secondary mb-12">
        Interactive element for triggering actions. Electric Cyan primary with glass-style variants.
      </p>

      <ComponentPreview title="Variants" description="Available button style variants." code={variantsCode}>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
      </ComponentPreview>

      <ComponentPreview title="Sizes" description="Available button sizes on the 8px grid." code={sizesCode}>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </ComponentPreview>

      <ComponentPreview title="States" description="Button states.">
        <Button>Default</Button>
        <Button disabled>Disabled</Button>
      </ComponentPreview>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Usage</h2>
        <CodeTabs
          tabs={[
            { label: 'React', code: usageCode, language: 'tsx' },
            { label: 'HTML', code: `<button class="btn btn-primary">Click me</button>`, language: 'html' },
          ]}
        />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Props</h2>
        <PropsTable data={buttonProps} />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Best Practices</h2>
        <div className="space-y-2.5">
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Use primary buttons for the main action on a page.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Write clear, action-oriented button labels.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--error-bg)', border: '1px solid var(--error-border)' }}>
            <p className="text-sm text-text-primary">Avoid using too many primary buttons on one screen.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
