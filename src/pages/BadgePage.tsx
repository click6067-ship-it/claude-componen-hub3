import { Badge } from '@/components/ui/Badge';
import { ComponentPreview } from '@/components/docs/ComponentPreview';
import { CodeBlock } from '@/components/docs/CodeBlock';
import { PropsTable } from '@/components/docs/PropsTable';

export function BadgePage() {
  const badgeProps = [
    { name: 'variant', type: "'default' | 'success' | 'warning' | 'error' | 'info' | 'lime' | 'trigger' | 'muted'", default: "'default'", description: 'The visual style of the badge. Includes v1.1 logic states.' },
    { name: 'children', type: 'ReactNode', description: 'Content displayed inside the badge.' },
  ];

  const basicCode = `import { Badge } from '@/components/ui/Badge';

function MyComponent() {
  return <Badge>New</Badge>;
}`;

  const variantsCode = `<Badge variant="default">Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="info">Info</Badge>`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Badge</h1>
      <p className="text-text-secondary mb-12">
        Small label component for displaying status, categories, or counts.
      </p>

      <ComponentPreview title="Variants" description="Available badge variants." code={variantsCode}>
        <Badge variant="default">Default</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
        <Badge variant="info">Info</Badge>
      </ComponentPreview>

      <ComponentPreview title="Status Indicators" description="Badges used as status indicators.">
        <div className="flex flex-wrap gap-2">
          <Badge variant="success">Active</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="error">Inactive</Badge>
          <Badge variant="info">Draft</Badge>
        </div>
      </ComponentPreview>

      <ComponentPreview title="Count Badges" description="Badges displaying counts.">
        <div className="flex flex-wrap gap-2">
          <Badge>1</Badge>
          <Badge variant="error">3</Badge>
          <Badge variant="success">12</Badge>
          <Badge variant="warning">99+</Badge>
        </div>
      </ComponentPreview>

      <ComponentPreview title="Logic States (v1.1)" description="Functional logic badges for AI/Technical UIs.">
        <div className="flex flex-wrap gap-2">
          <Badge variant="lime">Compiled</Badge>
          <Badge variant="trigger">Carry Out</Badge>
          <Badge variant="muted">PAD</Badge>
          <Badge variant="lime">Output: OK</Badge>
          <Badge variant="trigger">Threshold Met</Badge>
          <Badge variant="muted">Inactive</Badge>
        </div>
      </ComponentPreview>

      <ComponentPreview title="With Content" description="Badges with various content.">
        <div className="flex flex-wrap gap-2">
          <Badge variant="success">Verified</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="error">Closed</Badge>
          <Badge variant="info">Info</Badge>
          <Badge>Featured</Badge>
        </div>
      </ComponentPreview>

      <ComponentPreview title="In Context" description="Real-world usage example.">
        <div className="max-w-sm p-5 rounded-xl border border-border-primary glass-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[15px] font-semibold text-text-primary">Premium Plan</h3>
            <Badge variant="success">Active</Badge>
          </div>
          <p className="text-sm text-text-secondary mb-3">Full access to all features</p>
          <div className="flex gap-2">
            <Badge>Pro</Badge>
            <Badge variant="info">Popular</Badge>
          </div>
        </div>
      </ComponentPreview>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Usage</h2>
        <CodeBlock code={basicCode} language="tsx" />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Props</h2>
        <PropsTable data={badgeProps} />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Best Practices</h2>
        <div className="space-y-2.5">
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Choose meaningful variants (success, warning, error, etc.).</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Keep badge text concise.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--error-bg)', border: '1px solid var(--error-border)' }}>
            <p className="text-sm text-text-primary">Don't use too many badges on a single element.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
