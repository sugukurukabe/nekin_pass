'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

interface SkipLinkProps {
  targets: {
    id: string;
    label: string;
  }[];
}

export function SkipLink({ targets }: SkipLinkProps) {
  const t = useTranslations('accessibility');

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.setAttribute('tabindex', '-1');
      element.focus();
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-nenkin focus:text-white focus:rounded-lg focus:font-medium focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById('main-content')?.focus();
        document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      {t('skipToMain')}
    </a>
  );
}

// Page accessibility wrapper
interface A11yPageProps {
  children: React.ReactNode;
  title: string;
  description?: string;
}

export function A11yPage({ children, title, description }: A11yPageProps) {
  return (
    <>
      <header className="sr-only" role="banner">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="outline-none"
        role="main"
        aria-label={title}
      >
        {children}
      </main>
    </>
  );
}

// Live region for announcements
export function LiveRegion({ announce }: { announce: string | null }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    >
      {announce}
    </div>
  );
}

// Focus trap for modals
export function FocusTrap({ children, isActive }: { children: React.ReactNode; isActive: boolean }) {
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const focusableElements = document.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement?.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isActive]);

  return <>{children}</>;
}

// Announcer hook for screen readers
export function useAnnounce() {
  const [announcement, setAnnouncement] = useState<string | null>(null);

  const announce = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
    setAnnouncement(null);
    setTimeout(() => setAnnouncement(message), 100);
  };

  return { announcement, announce };
}
