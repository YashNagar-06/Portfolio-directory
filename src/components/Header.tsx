import { DepartmentLogo } from './DepartmentLogo';

export type AppRoute = 'home' | 'directory';

interface HeaderProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function Header({ route, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface-lowest border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-sm md:py-gutter-md flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex items-center gap-gutter-sm md:gap-gutter-md min-w-0 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 rounded"
        >
          <div className="bg-surface-lowest rounded p-1 shrink-0">
            <DepartmentLogo
              className="h-7 md:h-8 w-auto object-contain"
              alt="CSIT Department Logo"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-md md:text-title-lg text-on-surface leading-tight truncate">
              <span className="md:hidden">CSIT Portfolio Directory</span>
              <span className="hidden md:inline">CSIT Cyber Security Portfolio Directory</span>
            </span>
            <span className="font-mono text-mono-sm text-primary truncate">
              <span className="md:hidden">Batch 2024–2028</span>
              <span className="hidden md:inline">AITR INDORE · BATCH 2024–2028</span>
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-gutter-sm shrink-0">
          {/* Mobile contextual single toggle button matching Stitch mobile exports */}
          {route === 'home' ? (
            <a
              href="#/directory"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('directory');
              }}
              className="md:hidden px-gutter-sm py-gutter-xs rounded bg-surface-container text-primary border border-outline-variant font-label text-label-md whitespace-nowrap shrink-0 min-h-[36px] inline-flex items-center justify-center transition-colors duration-state-change hover:border-primary focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              Directory
            </a>
          ) : (
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="md:hidden px-gutter-sm py-gutter-xs rounded bg-surface-container text-on-surface-variant border border-outline-variant font-label text-label-md whitespace-nowrap shrink-0 min-h-[36px] inline-flex items-center justify-center transition-colors duration-state-change hover:border-primary hover:text-on-surface focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              Home
            </a>
          )}

          {/* Desktop two-tab navigation matching Stitch desktop exports */}
          <a
            href="#/"
            aria-current={route === 'home' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className={`hidden md:inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded border font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 ${
              route === 'home'
                ? 'bg-secondary-container text-primary border-outline-variant'
                : 'bg-surface-container text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface'
            }`}
          >
            Home
          </a>
          <a
            href="#/directory"
            aria-current={route === 'directory' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('directory');
            }}
            className={`hidden md:inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded border font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 ${
              route === 'directory'
                ? 'bg-secondary-container text-primary border-outline-variant'
                : 'bg-surface-container text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface'
            }`}
          >
            Student Directory
          </a>
        </nav>
      </div>
    </header>
  );
}
