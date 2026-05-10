import { Breadcrumb, BreadcrumbItem } from '@/components/ui/Breadcrumb';
import { ComponentPreview } from '@/components/docs/ComponentPreview';
import { CodeBlock } from '@/components/docs/CodeBlock';

export function BreadcrumbPage() {
  const basicCode = `import { Breadcrumb, BreadcrumbItem } from '@/components/ui/Breadcrumb';

function MyComponent() {
  return (
    <Breadcrumb>
      <BreadcrumbItem href="/">Home</BreadcrumbItem>
      <BreadcrumbItem href="/products">Products</BreadcrumbItem>
      <BreadcrumbItem active>Electronics</BreadcrumbItem>
    </Breadcrumb>
  );
}`;

  const multiLevelCode = `<Breadcrumb>
  <BreadcrumbItem href="/">Home</BreadcrumbItem>
  <BreadcrumbItem href="/docs">Documentation</BreadcrumbItem>
  <BreadcrumbItem href="/docs/components">Components</BreadcrumbItem>
  <BreadcrumbItem href="/docs/components/navigation">Navigation</BreadcrumbItem>
  <BreadcrumbItem active>Breadcrumb</BreadcrumbItem>
</Breadcrumb>`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Breadcrumb</h1>
      <p className="text-text-secondary mb-12">
        Navigation component showing the user's current location and path.
      </p>

      <ComponentPreview title="Basic Breadcrumb" description="A basic breadcrumb." code={basicCode}>
        <Breadcrumb>
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbItem href="/products">Products</BreadcrumbItem>
          <BreadcrumbItem active>Electronics</BreadcrumbItem>
        </Breadcrumb>
      </ComponentPreview>

      <ComponentPreview title="Two Levels" description="A two-level breadcrumb.">
        <Breadcrumb>
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbItem active>About</BreadcrumbItem>
        </Breadcrumb>
      </ComponentPreview>

      <ComponentPreview title="Multi-Level" description="A deep breadcrumb trail.">
        <Breadcrumb>
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbItem href="/docs">Documentation</BreadcrumbItem>
          <BreadcrumbItem href="/docs/components">Components</BreadcrumbItem>
          <BreadcrumbItem href="/docs/components/navigation">Navigation</BreadcrumbItem>
          <BreadcrumbItem active>Breadcrumb</BreadcrumbItem>
        </Breadcrumb>
      </ComponentPreview>

      <div className="mb-10">
        <CodeBlock code={multiLevelCode} language="tsx" />
      </div>

      <ComponentPreview title="In Context" description="Breadcrumb in a page layout.">
        <div className="w-full max-w-3xl p-6 rounded-xl border border-border-primary">
          <Breadcrumb className="mb-6">
            <BreadcrumbItem href="/">Home</BreadcrumbItem>
            <BreadcrumbItem href="/blog">Blog</BreadcrumbItem>
            <BreadcrumbItem active>Getting Started with React</BreadcrumbItem>
          </Breadcrumb>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight mb-3">Getting Started with React</h1>
          <p className="text-sm text-text-secondary">
            This article will guide you through the basics of React and help you build your first application.
          </p>
        </div>
      </ComponentPreview>

      <ComponentPreview title="Different Contexts" description="Breadcrumbs in various scenarios.">
        <div className="w-full space-y-4">
          {[
            { label: 'E-commerce', items: ['Home', 'Electronics', 'Phones', 'iPhone 15 Pro'] },
            { label: 'Documentation', items: ['Docs', 'API Reference', 'Authentication'] },
            { label: 'File System', items: ['Root', 'Users', 'john', 'documents'] },
          ].map(({ label, items }) => (
            <div key={label} className="p-4 rounded-xl border border-border-primary">
              <p className="text-[11px] text-text-disabled mb-2 font-medium uppercase tracking-wider">{label}</p>
              <Breadcrumb>
                {items.map((item, i) => (
                  <BreadcrumbItem
                    key={item}
                    href={i < items.length - 1 ? '/' : undefined}
                    active={i === items.length - 1}
                  >
                    {item}
                  </BreadcrumbItem>
                ))}
              </Breadcrumb>
            </div>
          ))}
        </div>
      </ComponentPreview>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Component Structure</h2>
        <div className="p-5 rounded-xl border border-border-primary bg-bg-secondary">
          <p className="text-sm text-text-secondary mb-4">Breadcrumb consists of 2 sub-components:</p>
          <ul className="space-y-2.5 text-sm text-text-secondary">
            <li className="flex items-start gap-2.5">
              <code className="text-brand-primary bg-bg-tertiary px-2 py-0.5 rounded-md text-[13px] font-medium border border-border-primary">Breadcrumb</code>
              <span>Container component with nav role.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <code className="text-brand-primary bg-bg-tertiary px-2 py-0.5 rounded-md text-[13px] font-medium border border-border-primary">BreadcrumbItem</code>
              <span>Individual path segment — supports href and active props.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Best Practices</h2>
        <div className="space-y-2.5">
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Mark the current page as the last active item.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Keep labels concise and descriptive.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Place breadcrumbs at the top of the page.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--error-bg)', border: '1px solid var(--error-border)' }}>
            <p className="text-sm text-text-primary">Avoid hierarchies deeper than 6 levels.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
