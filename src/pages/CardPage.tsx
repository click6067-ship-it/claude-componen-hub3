import { Card } from '@/components/ui/Card';
import { ComponentPreview } from '@/components/docs/ComponentPreview';
import { PropsTable } from '@/components/docs/PropsTable';

export function CardPage() {
  const cardProps = [
    { name: 'children', type: 'ReactNode', description: 'Content displayed inside the card.' },
    { name: 'hover', type: 'boolean', default: 'true', description: 'Enable/disable hover effect with glass sweep and cyan glow.' },
    { name: 'state', type: "'default' | 'active' | 'trigger' | 'success' | 'neutral' | 'muted'", default: "'default'", description: 'Contextual border state for logic-based UI (v1.1).' },
  ];

  const basicCode = `import { Card } from '@/components/ui/Card';

function MyComponent() {
  return (
    <Card>
      <h3>Card Title</h3>
      <p>Card content goes here...</p>
    </Card>
  );
}`;

  const withContentCode = `<Card>
  <h3 className="text-xl font-semibold text-text-primary mb-2">
    Card Title
  </h3>
  <p className="text-text-secondary">
    Obsidian Glass card with hover glow and sweep animation.
  </p>
</Card>`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Card</h1>
      <p className="text-text-secondary mb-12">
        Obsidian Glass container with Yongha glassmorphism — backdrop blur, cyan glow on hover, and diagonal sweep animation.
      </p>

      <ComponentPreview title="Basic Card" description="A simple glass card." code={basicCode}>
        <Card className="w-full max-w-sm">
          <h3 className="text-xl font-semibold text-text-primary mb-2">Card Title</h3>
          <p className="text-text-secondary">This is a basic glass card component.</p>
        </Card>
      </ComponentPreview>

      <ComponentPreview title="Card with Content" description="A card with rich content." code={withContentCode}>
        <Card className="w-full max-w-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center">
              <span className="text-brand-primary text-sm font-bold">YH</span>
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-text-primary">Yongha Design</h3>
              <p className="text-[12px] text-text-tertiary">Updated 2 hours ago</p>
            </div>
          </div>
          <p className="text-sm text-text-secondary mb-4">
            A comprehensive design system with Obsidian Glass components and Electric Cyan accents.
          </p>
          <div className="flex gap-2">
            <span className="px-2 py-0.5 text-[11px] rounded-md bg-brand-primary/10 text-brand-primary font-medium">Design</span>
            <span className="px-2 py-0.5 text-[11px] rounded-md bg-brand-success/10 text-brand-success font-medium">Active</span>
          </div>
        </Card>
      </ComponentPreview>

      <ComponentPreview title="Multiple Cards" description="Cards in a grid layout.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <h3 className="text-[15px] font-semibold text-text-primary mb-1.5">Card {i}</h3>
              <p className="text-sm text-text-secondary">Glass card content</p>
            </Card>
          ))}
        </div>
      </ComponentPreview>

      <ComponentPreview title="Logic States (v1.1)" description="Contextual border coloring based on functional state.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
          <Card state="active" hover={false}>
            <h3 className="text-[15px] font-semibold text-brand-primary mb-1">Active</h3>
            <p className="text-sm text-text-secondary">Cyan border — active signals</p>
          </Card>
          <Card state="success" hover={false}>
            <h3 className="text-[15px] font-semibold text-logic-lime mb-1">Success</h3>
            <p className="text-sm text-text-secondary">Lime border — compiled outputs</p>
          </Card>
          <Card state="trigger" hover={false}>
            <h3 className="text-[15px] font-semibold text-logic-red mb-1">Trigger</h3>
            <p className="text-sm text-text-secondary">Red border — carry bits, alerts</p>
          </Card>
          <Card state="neutral" hover={false}>
            <h3 className="text-[15px] font-semibold text-text-secondary mb-1">Neutral</h3>
            <p className="text-sm text-text-secondary">Subtle border — default state</p>
          </Card>
          <Card state="muted" hover={false}>
            <h3 className="text-[15px] font-semibold text-logic-slate mb-1">Muted</h3>
            <p className="text-sm text-text-secondary">Inactive gates, PAD values</p>
          </Card>
        </div>
      </ComponentPreview>

      <ComponentPreview title="Without Hover" description="A static card without hover effects.">
        <Card hover={false} className="w-full max-w-sm">
          <h3 className="text-xl font-semibold text-text-primary mb-2">Static Card</h3>
          <p className="text-text-secondary">This card has no hover effects.</p>
        </Card>
      </ComponentPreview>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Props</h2>
        <PropsTable data={cardProps} />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Best Practices</h2>
        <div className="space-y-2.5">
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Group logically related information together in glass cards.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Keep card content scannable and well-structured.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--error-bg)', border: '1px solid var(--error-border)' }}>
            <p className="text-sm text-text-primary">Avoid overloading cards with too much information.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
