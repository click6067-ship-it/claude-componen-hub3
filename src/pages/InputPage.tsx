import { Input } from '@/components/ui/Input';
import { ComponentPreview } from '@/components/docs/ComponentPreview';
import { PropsTable } from '@/components/docs/PropsTable';

export function InputPage() {
  const inputProps = [
    { name: 'label', type: 'string', description: 'Label displayed above the input.' },
    { name: 'error', type: 'string', description: 'Error message to display.' },
    { name: 'helperText', type: 'string', description: 'Helper text displayed below the input.' },
    { name: 'placeholder', type: 'string', description: 'Placeholder text for the input.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the input is disabled.' },
  ];

  const basicCode = `import { Input } from '@/components/ui/Input';

function MyComponent() {
  return <Input placeholder="Enter text..." />;
}`;

  const withLabelCode = `<Input
  label="Email"
  type="email"
  placeholder="your@email.com"
/>`;

  const withErrorCode = `<Input
  label="Username"
  error="This field is required"
  placeholder="Enter username"
/>`;

  const withHelperCode = `<Input
  label="Password"
  type="password"
  helperText="Must be at least 8 characters"
/>`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Input</h1>
      <p className="text-text-secondary mb-12">
        Form element with Electric Cyan focus glow. Supports labels, validation, and helper text.
      </p>

      <ComponentPreview title="Basic Input" description="A simple text input." code={basicCode}>
        <div className="w-full max-w-sm"><Input placeholder="Enter text..." /></div>
      </ComponentPreview>

      <ComponentPreview title="With Label" description="Input with a label." code={withLabelCode}>
        <div className="w-full max-w-sm"><Input label="Email" type="email" placeholder="your@email.com" /></div>
      </ComponentPreview>

      <ComponentPreview title="With Error" description="Input in error state." code={withErrorCode}>
        <div className="w-full max-w-sm"><Input label="Username" error="This field is required" placeholder="Enter username" /></div>
      </ComponentPreview>

      <ComponentPreview title="With Helper Text" description="Input with helper text." code={withHelperCode}>
        <div className="w-full max-w-sm"><Input label="Password" type="password" helperText="Must be at least 8 characters" /></div>
      </ComponentPreview>

      <ComponentPreview title="Disabled State" description="A disabled input.">
        <div className="w-full max-w-sm"><Input label="Disabled" disabled placeholder="Cannot edit" /></div>
      </ComponentPreview>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Props</h2>
        <PropsTable data={inputProps} />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Best Practices</h2>
        <div className="space-y-2.5">
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Always provide a clear label so users know what to enter.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Write specific, helpful error messages.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--error-bg)', border: '1px solid var(--error-border)' }}>
            <p className="text-sm text-text-primary">Don't use placeholders as a substitute for labels.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
