import { Link } from 'react-router-dom';
import { Palette, Layers, Zap, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Palette,
    title: 'Theme System',
    description: 'Comprehensive dark and light theme system with seamless transitions.',
  },
  {
    icon: Layers,
    title: 'Reusable Components',
    description: 'Production-ready UI components you can drop into any project.',
  },
  {
    icon: Zap,
    title: 'TypeScript Support',
    description: 'Full type safety with TypeScript-first component architecture.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Mobile-first responsive layouts that work on every screen size.',
  },
];

export function Introduction() {
  return (
    <div className="max-w-4xl animate-fade-in">
      {/* Hero */}
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[13px] font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
          v2.0 — Redesigned
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight leading-[1.1] mb-5">
          Build beautiful interfaces
          <br />
          <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
            with ComponentHub
          </span>
        </h1>
        <p className="text-lg text-text-secondary leading-relaxed max-w-2xl">
          A modern UI component library documentation site with dark/light theme support and reusable, production-ready components.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid gap-4 md:grid-cols-2 mb-16">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group p-6 rounded-2xl bg-bg-secondary border border-border-primary hover:border-border-hover transition-all duration-300 hover:shadow-md"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-4 group-hover:bg-brand-primary/15 transition-colors">
              <feature.icon className="w-5 h-5 text-brand-primary" />
            </div>
            <h3 className="text-[15px] font-semibold text-text-primary mb-1.5">
              {feature.title}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5 border border-brand-primary/15">
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Ready to get started?
        </h3>
        <p className="text-sm text-text-secondary mb-6">
          Explore the sidebar to browse live previews and code examples for every component.
        </p>
        <div className="flex gap-3">
          <Link
            to="/components/button"
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-brand-primary text-white text-sm font-medium hover:bg-brand-primary-hover transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
          >
            Browse Components
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-bg-secondary border border-border-primary text-text-primary text-sm font-medium hover:bg-bg-hover hover:border-border-hover transition-all duration-200"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
