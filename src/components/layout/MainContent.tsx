import { ReactNode } from 'react';

interface MainContentProps {
  children: ReactNode;
}

export function MainContent({ children }: MainContentProps) {
  return (
    <main className="pt-16 lg:pl-[260px] min-h-screen bg-bg-primary">
      <div className="max-w-[960px] mx-auto px-6 lg:px-10 py-10 lg:py-12">
        {children}
      </div>
    </main>
  );
}
