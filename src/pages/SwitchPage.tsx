import { Switch } from '@/components/ui/Switch';
import { ComponentPreview } from '@/components/docs/ComponentPreview';
import { CodeBlock } from '@/components/docs/CodeBlock';
import { PropsTable } from '@/components/docs/PropsTable';

export function SwitchPage() {
  const switchProps = [
    { name: 'label', type: 'string', description: 'Label displayed next to the switch.' },
    { name: 'checked', type: 'boolean', description: 'Whether the switch is on.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the switch is disabled.' },
    { name: 'onChange', type: '(e: ChangeEvent) => void', description: 'Callback when the switch state changes.' },
  ];

  const basicCode = `import { Switch } from '@/components/ui/Switch';

function MyComponent() {
  return <Switch label="Enable notifications" />;
}`;

  const controlledCode = `import { Switch } from '@/components/ui/Switch';
import { useState } from 'react';

function MyComponent() {
  const [enabled, setEnabled] = useState(false);

  return (
    <Switch
      label="Dark mode"
      checked={enabled}
      onChange={(e) => setEnabled(e.target.checked)}
    />
  );
}`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Switch</h1>
      <p className="text-text-secondary mb-12">
        Toggle component with Electric Cyan active glow for settings that apply immediately.
      </p>

      <ComponentPreview title="Basic Switch" description="A basic switch." code={basicCode}>
        <Switch label="Enable feature" />
      </ComponentPreview>

      <ComponentPreview title="With Labels" description="Switches with labels.">
        <div className="space-y-4">
          <Switch label="Enable notifications" />
          <Switch label="Dark mode" />
          <Switch label="Auto-save" />
          <Switch label="Show status" />
        </div>
      </ComponentPreview>

      <ComponentPreview title="States" description="On and off states.">
        <div className="space-y-4">
          <Switch label="Off (default)" />
          <Switch label="On" defaultChecked />
        </div>
      </ComponentPreview>

      <ComponentPreview title="Disabled State" description="Disabled switches.">
        <div className="space-y-4">
          <Switch label="Disabled off" disabled />
          <Switch label="Disabled on" disabled defaultChecked />
        </div>
      </ComponentPreview>

      <ComponentPreview title="Without Labels" description="Switches without labels.">
        <div className="flex gap-4">
          <Switch />
          <Switch defaultChecked />
          <Switch disabled />
        </div>
      </ComponentPreview>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Controlled Component</h2>
        <p className="text-sm text-text-secondary mb-5">Control the switch with React state.</p>
        <CodeBlock code={controlledCode} language="tsx" />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Props</h2>
        <PropsTable data={switchProps} />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Best Practices</h2>
        <div className="space-y-2.5">
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Use switches for settings that take effect immediately.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Label should describe the feature, not the current state.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--error-bg)', border: '1px solid var(--error-border)' }}>
            <p className="text-sm text-text-primary">Use checkboxes for options that require form submission.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
