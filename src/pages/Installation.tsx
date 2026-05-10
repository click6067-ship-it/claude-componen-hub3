import { Link } from 'react-router-dom';
import { CodeBlock } from '@/components/docs/CodeBlock';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export function Installation() {
  const npmInstall = `npm install componenthub`;
  const yarnInstall = `yarn add componenthub`;
  const pnpmInstall = `pnpm add componenthub`;

  const setupCode = `import 'componenthub/dist/styles.css';`;

  const tailwindConfig = `// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/componenthub/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          // ... more colors
        },
      },
    },
  },
};`;

  const themeSetup = `<!-- Yongha Design System: Dark-only -->
<html data-theme="dark">
  <!-- Your app -->
</html>`;

  const requirements = [
    'React 18.0 or higher',
    'TypeScript 5.0 or higher (optional)',
    'Tailwind CSS 3.0 or higher (optional)',
  ];

  return (
    <div className="max-w-4xl animate-fade-in">
      <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-3">
        Installation
      </h1>
      <p className="text-text-secondary mb-12">
        Get ComponentHub set up in your project in minutes.
      </p>

      {/* Install */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          Package Installation
        </h2>
        <p className="text-sm text-text-secondary mb-5">
          Install using your preferred package manager.
        </p>

        <div className="space-y-3">
          {[
            { label: 'npm', code: npmInstall },
            { label: 'yarn', code: yarnInstall },
            { label: 'pnpm', code: pnpmInstall },
          ].map(({ label, code }) => (
            <div key={label}>
              <span className="text-[11px] font-semibold text-text-tertiary uppercase tracking-wider mb-1.5 block">{label}</span>
              <CodeBlock code={code} language="bash" />
            </div>
          ))}
        </div>
      </section>

      {/* Setup CSS */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          CSS Setup
        </h2>
        <p className="text-sm text-text-secondary mb-5">
          Import the ComponentHub stylesheet in your application entry point.
        </p>
        <CodeBlock code={setupCode} language="tsx" />
      </section>

      {/* Tailwind Configuration */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          Tailwind CSS Configuration
        </h2>
        <p className="text-sm text-text-secondary mb-5">
          If you're using Tailwind CSS, add ComponentHub to your content paths.
        </p>
        <CodeBlock code={tailwindConfig} language="javascript" />
      </section>

      {/* Theme Setup */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          Theme Setup
        </h2>
        <p className="text-sm text-text-secondary mb-5">
          The Yongha Design System uses a premium dark-only theme. Add the data-theme attribute to enable it.
        </p>
        <CodeBlock code={themeSetup} language="html" />
      </section>

      {/* Requirements */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          Requirements
        </h2>
        <div className="p-5 rounded-2xl border border-border-primary glass-card">
          <ul className="space-y-3">
            {requirements.map((req) => (
              <li key={req} className="flex items-center gap-3 text-sm text-text-secondary">
                <CheckCircle2 className="w-4 h-4 text-brand-success flex-shrink-0" />
                {req}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Next Steps */}
      <section className="mb-14">
        <h2 className="text-lg font-semibold text-text-primary mb-4 tracking-tight">
          Next Steps
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          <Link
            to="/quick-start"
            className="group p-5 rounded-2xl border border-border-primary hover:border-border-hover transition-all duration-300 block glass-card glass-sweep"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[15px] font-semibold text-text-primary">Quick Start</h3>
              <ArrowRight className="w-4 h-4 text-text-tertiary group-hover:text-brand-primary group-hover:translate-x-0.5 transition-all" />
            </div>
            <p className="text-sm text-text-tertiary">Build your first component</p>
          </Link>

          <Link
            to="/components/button"
            className="group p-5 rounded-2xl border border-border-primary hover:border-border-hover transition-all duration-300 block glass-card glass-sweep"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[15px] font-semibold text-text-primary">Components</h3>
              <ArrowRight className="w-4 h-4 text-text-tertiary group-hover:text-brand-primary group-hover:translate-x-0.5 transition-all" />
            </div>
            <p className="text-sm text-text-tertiary">Explore all available components</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
