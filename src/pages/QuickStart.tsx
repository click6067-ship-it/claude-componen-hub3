import { Link } from 'react-router-dom';
import { CodeBlock } from '@/components/docs/CodeBlock';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export function QuickStart() {
  const basicExample = `import { Button } from 'componenthub';

function App() {
  return (
    <Button variant="primary">
      Click me
    </Button>
  );
}`;

  const formExample = `import { Button, Input } from 'componenthub';
import { useState } from 'react';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login:', { email, password });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
      />

      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
      />

      <Button type="submit" variant="primary">
        Sign In
      </Button>
    </form>
  );
}`;

  const cardExample = `import { Card, Button } from 'componenthub';

function ProductCard() {
  return (
    <Card>
      <h3 className="text-xl font-semibold mb-2">
        Premium Plan
      </h3>
      <p className="text-text-secondary mb-4">
        Get access to all features
      </p>
      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-3xl font-bold">$29</span>
        <span className="text-text-secondary">/month</span>
      </div>
      <Button variant="primary" className="w-full">
        Get Started
      </Button>
    </Card>
  );
}`;

  const themeToggle = `import { useTheme } from 'componenthub';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}`;

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">
        Quick Start
      </h1>
      <p className="text-text-secondary mb-12">
        Get up and running with ComponentHub in 5 minutes.
      </p>

      {/* Basic Usage */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          Basic Usage
        </h2>
        <p className="text-sm text-text-secondary mb-5">
          Start with the simplest example — import and use a Button component.
        </p>

        <div className="mb-5 p-10 rounded-2xl bg-bg-secondary border border-border-primary flex justify-center">
          <Button variant="primary">Click me</Button>
        </div>

        <CodeBlock code={basicExample} language="tsx" />
      </section>

      {/* Form Example */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          Building a Form
        </h2>
        <p className="text-sm text-text-secondary mb-5">
          Combine Input and Button to create a login form.
        </p>

        <div className="mb-5 p-10 rounded-2xl bg-bg-secondary border border-border-primary">
          <div className="max-w-sm mx-auto space-y-4">
            <Input label="Email" type="email" placeholder="your@email.com" />
            <Input label="Password" type="password" placeholder="••••••••" />
            <Button variant="primary" className="w-full">Sign In</Button>
          </div>
        </div>

        <CodeBlock code={formExample} language="tsx" />
      </section>

      {/* Card Example */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          Card Layout
        </h2>
        <p className="text-sm text-text-secondary mb-5">
          Use Card to structure and contain your content.
        </p>

        <div className="mb-5 p-10 rounded-2xl bg-bg-secondary border border-border-primary flex justify-center">
          <Card className="max-w-sm w-full">
            <h3 className="text-xl font-semibold text-text-primary mb-2">Premium Plan</h3>
            <p className="text-text-secondary mb-4">Get access to all features</p>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-bold text-text-primary">$29</span>
              <span className="text-text-secondary">/month</span>
            </div>
            <Button variant="primary" className="w-full">Get Started</Button>
          </Card>
        </div>

        <CodeBlock code={cardExample} language="tsx" />
      </section>

      {/* Theme Toggle */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          Theme Switching
        </h2>
        <p className="text-sm text-text-secondary mb-5">
          Use the useTheme hook to toggle between dark and light modes.
        </p>
        <CodeBlock code={themeToggle} language="tsx" />
      </section>

      {/* Next Steps */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          Explore More
        </h2>
        <div className="p-6 rounded-2xl bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5 border border-brand-primary/15">
          <h3 className="text-[15px] font-semibold text-text-primary mb-4">
            Dive deeper into the component library
          </h3>
          <ul className="space-y-2.5">
            {[
              { to: '/components/button', label: 'Button — Various button styles' },
              { to: '/components/input', label: 'Input — Form input fields' },
              { to: '/components/card', label: 'Card — Content containers' },
              { to: '/foundations/colors', label: 'Foundations — Design system basics' },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-text-secondary hover:text-brand-primary transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-brand-primary" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
