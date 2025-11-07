import type { ReactNode } from 'react';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => (
  <div className="min-h-screen bg-violet-950 flex items-center justify-center p-8">
    <div className="max-w-4xl w-full">
      <div className="bg-purple-900 rounded-lg shadow-xl p-6 border border-purple-900/20">
        {children}
      </div>
    </div>
  </div>
);

export default MainLayout;
