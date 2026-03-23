import { Checkbox } from '@/components/ui/Checkbox';
import { ComponentPreview } from '@/components/docs/ComponentPreview';
import { CodeBlock } from '@/components/docs/CodeBlock';
import { PropsTable } from '@/components/docs/PropsTable';

export function CheckboxPage() {
  const checkboxProps = [
    { name: 'label', type: 'string', description: 'Label displayed next to the checkbox.' },
    { name: 'checked', type: 'boolean', description: 'Whether the checkbox is checked.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the checkbox is disabled.' },
    { name: 'onChange', type: '(e: ChangeEvent) => void', description: 'Callback when the check state changes.' },
  ];

  const basicCode = `import { Checkbox } from '@/components/ui/Checkbox';

function MyComponent() {
  return <Checkbox label="Accept terms and conditions" />;
}`;

  const controlledCode = `import { Checkbox } from '@/components/ui/Checkbox';
import { useState } from 'react';

function MyComponent() {
  const [checked, setChecked] = useState(false);

  return (
    <Checkbox
      label="Subscribe to newsletter"
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
}`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Checkbox</h1>
      <p className="text-text-secondary mb-12">
        Input component with Electric Cyan check state and glow effect.
      </p>

      <ComponentPreview title="Basic Checkbox" description="A basic checkbox." code={basicCode}>
        <Checkbox label="Default checkbox" />
      </ComponentPreview>

      <ComponentPreview title="With Labels" description="Checkboxes with labels.">
        <div className="space-y-3">
          <Checkbox label="Accept terms and conditions" />
          <Checkbox label="Subscribe to newsletter" />
          <Checkbox label="Enable notifications" />
        </div>
      </ComponentPreview>

      <ComponentPreview title="Checked States" description="Checked and unchecked states.">
        <div className="space-y-3">
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
        </div>
      </ComponentPreview>

      <ComponentPreview title="Disabled State" description="Disabled checkboxes.">
        <div className="space-y-3">
          <Checkbox label="Disabled unchecked" disabled />
          <Checkbox label="Disabled checked" disabled defaultChecked />
        </div>
      </ComponentPreview>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Controlled Component</h2>
        <p className="text-sm text-text-secondary mb-5">Control the checkbox with React state.</p>
        <CodeBlock code={controlledCode} language="tsx" />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Props</h2>
        <PropsTable data={checkboxProps} />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Best Practices</h2>
        <div className="space-y-2.5">
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Provide clear labels that describe the checkbox purpose.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Group related checkboxes together.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--error-bg)', border: '1px solid var(--error-border)' }}>
            <p className="text-sm text-text-primary">Don't use checkboxes for single selections — use radio buttons instead.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
