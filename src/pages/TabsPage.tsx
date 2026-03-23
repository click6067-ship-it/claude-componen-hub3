import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { ComponentPreview } from '@/components/docs/ComponentPreview';
import { CodeBlock } from '@/components/docs/CodeBlock';

export function TabsPage() {
  const basicCode = `import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';

function MyComponent() {
  return (
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>

      <TabsContent value="tab1">
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2">
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3">
        Content for Tab 3
      </TabsContent>
    </Tabs>
  );
}`;

  const withContentCode = `<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
    <TabsTrigger value="notifications">Notifications</TabsTrigger>
  </TabsList>

  <TabsContent value="account" className="mt-6">
    <div className="space-y-4">
      <Input label="Username" />
      <Input label="Email" type="email" />
      <Button>Save Changes</Button>
    </div>
  </TabsContent>

  <TabsContent value="password" className="mt-6">
    <div className="space-y-4">
      <Input label="Current Password" type="password" />
      <Input label="New Password" type="password" />
      <Button>Update Password</Button>
    </div>
  </TabsContent>

  <TabsContent value="notifications" className="mt-6">
    <div className="space-y-3">
      <Switch label="Email notifications" />
      <Switch label="Push notifications" />
      <Switch label="SMS notifications" />
    </div>
  </TabsContent>
</Tabs>`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">Tabs</h1>
      <p className="text-text-secondary mb-12">
        Organize related content into groups, displaying one group at a time.
      </p>

      <ComponentPreview title="Basic Tabs" description="A basic tab component." code={basicCode}>
        <Tabs defaultValue="tab1" className="w-full max-w-md">
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1" className="mt-4 p-4 rounded-xl border border-border-primary">
            <p className="text-sm text-text-secondary">Content for Tab 1</p>
          </TabsContent>
          <TabsContent value="tab2" className="mt-4 p-4 rounded-xl border border-border-primary">
            <p className="text-sm text-text-secondary">Content for Tab 2</p>
          </TabsContent>
          <TabsContent value="tab3" className="mt-4 p-4 rounded-xl border border-border-primary">
            <p className="text-sm text-text-secondary">Content for Tab 3</p>
          </TabsContent>
        </Tabs>
      </ComponentPreview>

      <ComponentPreview title="With Rich Content" description="Tabs with rich content panels.">
        <Tabs defaultValue="overview" className="w-full max-w-2xl">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-6">
            <div className="p-6 rounded-xl border border-border-primary space-y-4">
              <h3 className="text-[15px] font-semibold text-text-primary">Project Overview</h3>
              <p className="text-sm text-text-secondary">
                Welcome to your project dashboard. Here you can see an overview of your project's status.
              </p>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-bg-secondary text-center border border-border-primary shadow-sm">
                  <div className="text-xl font-bold text-text-primary">24</div>
                  <div className="text-[11px] text-text-tertiary mt-0.5">Total Tasks</div>
                </div>
                <div className="p-3 rounded-xl bg-bg-secondary text-center border border-border-primary shadow-sm">
                  <div className="text-xl font-bold text-brand-success">18</div>
                  <div className="text-[11px] text-text-tertiary mt-0.5">Completed</div>
                </div>
                <div className="p-3 rounded-xl bg-bg-secondary text-center border border-border-primary shadow-sm">
                  <div className="text-xl font-bold text-brand-warning">6</div>
                  <div className="text-[11px] text-text-tertiary mt-0.5">Pending</div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="analytics" className="mt-6">
            <div className="p-6 rounded-xl border border-border-primary">
              <h3 className="text-[15px] font-semibold text-text-primary mb-3">Analytics Dashboard</h3>
              <p className="text-sm text-text-secondary">View detailed analytics and metrics for your project.</p>
            </div>
          </TabsContent>
          <TabsContent value="settings" className="mt-6">
            <div className="p-6 rounded-xl border border-border-primary">
              <h3 className="text-[15px] font-semibold text-text-primary mb-3">Project Settings</h3>
              <p className="text-sm text-text-secondary">Configure your project settings and preferences.</p>
            </div>
          </TabsContent>
        </Tabs>
      </ComponentPreview>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Full Example</h2>
        <p className="text-sm text-text-secondary mb-5">Tabs used with form components.</p>
        <CodeBlock code={withContentCode} language="tsx" />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Component Structure</h2>
        <div className="p-5 rounded-xl border border-border-primary bg-bg-secondary">
          <p className="text-sm text-text-secondary mb-4">Tabs consists of 4 sub-components:</p>
          <ul className="space-y-2.5 text-sm text-text-secondary">
            {[
              { code: 'Tabs', desc: 'Container component — set defaultValue here.' },
              { code: 'TabsList', desc: 'Wraps the tab triggers.' },
              { code: 'TabsTrigger', desc: 'Individual tab button — identified by value.' },
              { code: 'TabsContent', desc: 'Content panel — linked by value.' },
            ].map((item) => (
              <li key={item.code} className="flex items-start gap-2.5">
                <code className="text-brand-primary bg-bg-tertiary px-2 py-0.5 rounded-md text-[13px] font-medium border border-border-primary">{item.code}</code>
                <span>{item.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">Best Practices</h2>
        <div className="space-y-2.5">
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Group logically related content together.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
            <p className="text-sm text-text-primary">Keep tab labels concise and descriptive.</p>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--error-bg)', border: '1px solid var(--error-border)' }}>
            <p className="text-sm text-text-primary">Avoid using more than 5 tabs.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
