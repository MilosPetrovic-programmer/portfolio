import React, { useEffect, useRef, useState } from 'react';
import {
  Sun,
  Moon,
  Terminal,
  Briefcase,
  Code2,
  Cpu,
  Mail,
  Award,
  Calendar,
  Menu,
  X,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useTheme } from '@/hooks/useTheme';
import {
  PORTFOLIO_SECTION_IDS,
  useActiveSection,
} from '@/hooks/useActiveSection';

const NAVIGATION_ITEMS = [
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'credentials', label: 'Credentials', icon: Award },
  { id: 'eduscheduler', label: 'EduScheduler', icon: Calendar },
  { id: 'tv-emulator', label: 'Smart TV', icon: Cpu },
  { id: 'contact', label: 'Contact', icon: Mail },
] as const;

export const Navbar: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const activeSectionId = useActiveSection(PORTFOLIO_SECTION_IDS);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleDocumentPointerDown = (event: PointerEvent): void => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleDocumentKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') return;

      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    document.addEventListener('pointerdown', handleDocumentPointerDown);
    document.addEventListener('keydown', handleDocumentKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handleDocumentPointerDown);
      document.removeEventListener('keydown', handleDocumentKeyDown);
    };
  }, [isMenuOpen]);

  const handleNavigation = (): void => {
    if (!isMenuOpen) return;

    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/80 backdrop-blur-md"
    >
      <div className="relative max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex min-w-0 items-center gap-3 group">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold shadow-sm transition-transform group-hover:scale-105">
            <Terminal className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="whitespace-nowrap font-bold text-foreground tracking-tight text-base sm:text-lg">
              Miloš Petrović
            </span>
            <span className="hidden lg:inline-block ml-2 text-xs font-mono text-muted-foreground border border-border/80 rounded px-1.5 py-0.5">
              Junior Frontend Developer
            </span>
          </div>
        </a>

        <div className="flex shrink-0 items-center gap-2">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="portfolio-section-navigation"
            className="h-11 w-11 p-0 rounded-lg text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:hidden"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
          <nav
            id="portfolio-section-navigation"
            aria-label="Portfolio sections"
            className={
              isMenuOpen
                ? 'absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-border bg-background/95 p-3 shadow-lg backdrop-blur-md lg:static lg:flex-row lg:items-center lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none'
                : 'hidden lg:flex lg:items-center lg:gap-2'
            }
          >
            {NAVIGATION_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeSectionId === id;

              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={handleNavigation}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-11 items-center gap-2 rounded-md border-l-2 px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:border-l-0 lg:border-b-2 lg:px-2 ${
                    isActive
                      ? 'border-primary text-primary lg:border-primary'
                      : 'border-transparent text-muted-foreground hover:bg-surface-hover hover:text-foreground lg:hover:bg-transparent'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </a>
              );
            })}
          </nav>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="h-11 w-11 p-0 rounded-lg text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
};
