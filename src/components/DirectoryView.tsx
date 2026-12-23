import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, FolderOpen, Info, Search, UserSearch, UserX, X } from 'lucide-react';
import {
  AvatarTone,
  formatStudentName,
  getAvatarTone,
  getStudentInitials,
  StudentGroup,
  STUDENTS,
} from '../data/students';

type FilterOption = 'all' | StudentGroup;

const AVATAR_TONE_CLASSES: Record<AvatarTone, string> = {
  cyan: 'bg-secondary-container text-primary',
  emerald: 'bg-accent-emerald-container text-accent-emerald',
  amber: 'bg-tertiary-container text-on-tertiary-container',
  neutral: 'bg-surface-high text-on-surface-variant',
};

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'boys', label: 'Boys' },
  { value: 'girls', label: 'Girls' },
];

export function DirectoryView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [notice, setNotice] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const showNotUpdatedNotice = (studentName: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setNotice(`${studentName}: Portfolio not updated yet`);
    timerRef.current = window.setTimeout(() => {
      setNotice(null);
      timerRef.current = null;
    }, 3500);
  };

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return STUDENTS.filter((student) => {
      const matchesGroup = activeFilter === 'all' || student.group === activeFilter;
      const matchesSearch =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.enrollment.toLowerCase().includes(query);
      return matchesGroup && matchesSearch;
    });
  }, [searchQuery, activeFilter]);

  const portfolioCount = useMemo(
    () => filteredStudents.filter((student) => student.portfolio.trim().length > 0).length,
    [filteredStudents],
  );

  const handleReset = () => {
    setSearchQuery('');
    setActiveFilter('all');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
      {/* Directory Title + Counters */}
      <section className="flex flex-col md:flex-row md:flex-wrap md:items-end justify-between gap-gutter-md md:gap-gutter-lg border-b border-outline-variant pb-gutter-md md:pb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Student Directory
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-balance">
            Department of Cyber Security (CSIT) · Batch 2024–2028
          </p>
        </div>

        <div className="grid grid-cols-2 md:flex items-center gap-gutter-sm md:gap-gutter-md">
          <div className="bg-surface-container border border-outline-variant rounded px-gutter-sm md:px-gutter-md py-gutter-sm flex items-center gap-gutter-xs md:gap-gutter-sm">
            <UserSearch className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm md:text-mono-md text-on-surface tabular-nums whitespace-nowrap">
              <span className="md:hidden">{filteredStudents.length} Shown</span>
              <span className="hidden md:inline">
                {filteredStudents.length}{' '}
                {filteredStudents.length === 1 ? 'Student Shown' : 'Students Shown'}
              </span>
            </span>
          </div>

          <div className="bg-surface-container border border-outline-variant rounded px-gutter-sm md:px-gutter-md py-gutter-sm flex items-center gap-gutter-xs md:gap-gutter-sm">
            <FolderOpen className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm md:text-mono-md text-primary tabular-nums whitespace-nowrap">
              <span className="md:hidden">
                {portfolioCount} {portfolioCount === 1 ? 'Portfolio' : 'Portfolios'}
              </span>
              <span className="hidden md:inline">
                {portfolioCount}{' '}
                {portfolioCount === 1 ? 'Portfolio Available' : 'Portfolios Available'}
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <section
        aria-label="Search and filter students"
        className="flex flex-col md:flex-row md:flex-wrap md:items-center justify-between gap-gutter-sm md:gap-gutter-md"
      >
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center w-full md:max-w-md bg-surface-container border border-outline-variant focus-within:border-primary rounded px-gutter-md py-gutter-sm gap-gutter-sm transition-colors duration-state-change ease-state-change"
        >
          <Search className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search students by name or enrollment ID"
            placeholder="Search by student name or enrollment ID..."
            className="w-full bg-transparent border-0 p-0 text-on-surface placeholder-outline font-body text-body-md focus:ring-0 focus:outline-none"
          />
          {searchQuery.trim().length > 0 && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="inline-flex items-center justify-center w-5 h-5 rounded text-on-surface-variant hover:text-on-surface focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </form>

        {/* Interactive Filter Controls */}
        <div role="group" aria-label="Filter by group" className="flex items-center gap-gutter-sm">
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(option.value)}
                className={`inline-flex items-center justify-center px-gutter-md py-gutter-xs min-h-[34px] rounded-full border font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Student Card Grid */}
      <section aria-label="Student cards">
        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
            {filteredStudents.map((student) => {
              const displayName = formatStudentName(student.name);
              const initials = getStudentInitials(student.name);
              const tone = getAvatarTone(student);
              const portfolioUrl = student.portfolio.trim();
              const hasPortfolio = portfolioUrl.length > 0;

              return (
                <article
                  key={student.id}
                  className={`h-full bg-surface-container border border-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md transition-[transform,border-color,box-shadow] duration-state-change ease-state-change ${
                    hasPortfolio ? 'hover:border-primary hover:-translate-y-0.5 hover:shadow-md' : ''
                  }`}
                >
                  <header className="flex items-center gap-gutter-md">
                    <div
                      className={`w-11 h-11 md:w-12 md:h-12 rounded border border-outline-variant flex items-center justify-center shrink-0 ${AVATAR_TONE_CLASSES[tone]}`}
                    >
                      <span className="font-headline text-title-md md:text-title-lg">
                        {initials}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2
                        className="font-title text-title-md text-on-surface truncate"
                        title={displayName}
                      >
                        {displayName}
                      </h2>
                      <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {student.enrollment}
                      </p>
                    </div>
                  </header>

                  <div className="flex items-center justify-between gap-gutter-sm text-label-md text-on-surface-variant font-label">
                    <span className="tabular-nums">#{String(student.id).padStart(2, '0')}</span>
                    <span>{hasPortfolio ? 'Portfolio available' : 'Pending'}</span>
                  </div>

                  <footer>
                    {hasPortfolio ? (
                      <a
                        href={portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm min-h-[42px] rounded bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                      >
                        <span>View Portfolio</span>
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => showNotUpdatedNotice(displayName)}
                        className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm min-h-[42px] rounded bg-surface-high text-on-surface-variant border border-outline-variant hover:border-primary hover:text-on-surface font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 cursor-pointer"
                      >
                        <span>View Portfolio</span>
                      </button>
                    )}
                  </footer>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-xl md:p-section flex flex-col items-center justify-center text-center gap-gutter-md">
            <UserX
              className="w-10 h-10 md:w-12 md:h-12 text-outline md:text-on-surface-variant"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">
                No students found
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                No student profiles match your current search or filter selection.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[42px] rounded bg-surface-high text-primary border border-outline-variant hover:border-primary font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Non-blocking notice toast for students without a portfolio URL */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-gutter-lg left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md bg-on-surface text-surface-lowest border border-outline rounded-md px-gutter-md py-gutter-sm shadow-lg flex items-center justify-between gap-gutter-sm"
        >
          <div className="flex items-center gap-gutter-sm min-w-0">
            <Info className="w-4 h-4 text-primary-container shrink-0" aria-hidden="true" />
            <span className="font-body text-body-md truncate">{notice}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss message"
            className="inline-flex items-center justify-center w-7 h-7 rounded text-surface-lowest/80 hover:text-surface-lowest focus-visible:outline-2 focus-visible:outline-primary-container shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </main>
  );
}
