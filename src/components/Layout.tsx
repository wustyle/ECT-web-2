import { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { applySeo, type SeoInput } from '@/lib/seo';

interface LayoutProps extends SeoInput {
  children: React.ReactNode;
}

export function Layout({ children, ...seo }: LayoutProps) {
  useEffect(() => {
    applySeo(seo);
  }, [seo.title, seo.description, seo.path]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
