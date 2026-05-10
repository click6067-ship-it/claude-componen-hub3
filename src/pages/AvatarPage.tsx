import { Avatar } from '@/components/ui/Avatar';
import { ComponentPreview } from '@/components/docs/ComponentPreview';
import { CodeBlock } from '@/components/docs/CodeBlock';
import { PropsTable } from '@/components/docs/PropsTable';

export function AvatarPage() {
  const avatarProps = [
    { name: 'src', type: 'string', description: 'URL of the avatar image.' },
    { name: 'alt', type: 'string', description: 'Alt text for the image.' },
    { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'The size of the avatar.' },
    { name: 'fallback', type: 'string', description: 'Text to display when no image is provided.' },
  ];

  const basicCode = `import { Avatar } from '@/components/ui/Avatar';

function MyComponent() {
  return <Avatar alt="John Doe" fallback="JD" />;
}`;

  const withImageCode = `<Avatar
  src="https://i.pravatar.cc/150?img=1"
  alt="User Name"
/>`;

  const sizesCode = `<Avatar size="sm" alt="Small" fallback="SM" />
<Avatar size="md" alt="Medium" fallback="MD" />
<Avatar size="lg" alt="Large" fallback="LG" />
<Avatar size="xl" alt="Extra Large" fallback="XL" />`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Avatar</h1>
      <p className="text-text-secondary mb-12">
        Visual representation of a user with cyan gradient fallback.
      </p>

      <ComponentPreview title="Sizes" description="Available avatar sizes." code={sizesCode}>
        <Avatar size="sm" alt="Small" fallback="SM" />
        <Avatar size="md" alt="Medium" fallback="MD" />
        <Avatar size="lg" alt="Large" fallback="LG" />
        <Avatar size="xl" alt="Extra Large" fallback="XL" />
      </ComponentPreview>

      <ComponentPreview title="With Fallback Text" description="Initials displayed when no image is available.">
        <Avatar alt="John Doe" fallback="JD" />
        <Avatar alt="Sarah Smith" fallback="SS" />
        <Avatar alt="Mike Johnson" fallback="MJ" />
        <Avatar alt="Emma Wilson" fallback="EW" />
      </ComponentPreview>

      <ComponentPreview title="With Images" description="Avatars with images.">
        <Avatar src="https://i.pravatar.cc/150?img=1" alt="User 1" />
        <Avatar src="https://i.pravatar.cc/150?img=2" alt="User 2" />
        <Avatar src="https://i.pravatar.cc/150?img=3" alt="User 3" />
        <Avatar src="https://i.pravatar.cc/150?img=4" alt="User 4" />
      </ComponentPreview>

      <ComponentPreview title="Avatar Group" description="Overlapping avatar group.">
        <div className="flex -space-x-2">
          <Avatar src="https://i.pravatar.cc/150?img=5" alt="User 1" size="md" />
          <Avatar src="https://i.pravatar.cc/150?img=6" alt="User 2" size="md" />
          <Avatar src="https://i.pravatar.cc/150?img=7" alt="User 3" size="md" />
          <Avatar src="https://i.pravatar.cc/150?img=8" alt="User 4" size="md" />
          <Avatar fallback="+5" size="md" />
        </div>
      </ComponentPreview>

      <ComponentPreview title="In Context" description="Real-world usage example.">
        <div className="max-w-sm p-5 rounded-xl border border-border-primary glass-card">
          <div className="flex items-center gap-3 mb-3">
            <Avatar src="https://i.pravatar.cc/150?img=9" alt="Jane Cooper" />
            <div>
              <h3 className="text-sm font-semibold text-text-primary">Jane Cooper</h3>
              <p className="text-[12px] text-text-tertiary">jane.cooper@example.com</p>
            </div>
          </div>
          <p className="text-sm text-text-secondary">UI/UX Designer at ComponentHub</p>
        </div>
      </ComponentPreview>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Usage</h2>
        <CodeBlock code={basicCode} language="tsx" />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">With Image</h2>
        <CodeBlock code={withImageCode} language="tsx" />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Props</h2>
        <PropsTable data={avatarProps} />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Best Practices</h2>
        <div className="space-y-2.5">
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Always provide alt text for accessibility.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Provide a fallback for when images fail to load.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--error-bg)', border: '1px solid var(--error-border)' }}>
            <p className="text-sm text-text-primary">Don't use low-resolution images that appear blurry.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
