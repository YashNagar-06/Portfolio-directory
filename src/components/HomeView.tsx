import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  ShieldCheck,
  ShieldUser,
  Terminal,
  Users,
} from 'lucide-react';
import { ASSETS, BATCH_STATS, formatStudentName, STUDENTS } from '../data/students';
import { DepartmentLogo } from './DepartmentLogo';

interface HomeViewProps {
  onEnterDirectory: () => void;
}

export function HomeView({ onEnterDirectory }: HomeViewProps) {
  const [campusImgFailed, setCampusImgFailed] = useState(false);
  const [showPendingList, setShowPendingList] = useState(true);

  const { updatedCount, pendingStudents, updatedPercent, pendingPercent } = useMemo(() => {
    const pending = STUDENTS.filter((student) => student.portfolio.trim().length === 0);
    const updated = STUDENTS.length - pending.length;
    const total = STUDENTS.length || 1;
    const upPct = Math.round((updated / total) * 100);
    return {
      updatedCount: updated,
      pendingStudents: pending,
      updatedPercent: upPct,
      pendingPercent: 100 - upPct,
    };
  }, []);

  return (
    <main className="flex-1">
      {/* Hero Section with College Campus Background */}
      <section className="relative border-b border-outline-variant overflow-hidden">
        {!campusImgFailed ? (
          <img
            src={ASSETS.campusUrl}
            alt="Acropolis Institute of Technology and Research Campus"
            referrerPolicy="no-referrer"
            onError={() => setCampusImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-surface-low via-secondary-container/40 to-surface-container"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-surface-lowest/90 via-surface-low/80 to-secondary-container/75"
        />
        <div aria-hidden="true" className="absolute inset-0 cyber-grid" />

        <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl md:py-section">
          <div className="max-w-3xl flex flex-col items-start gap-gutter-lg">
            {/* Institute emblem lockup */}
            <div className="w-full sm:w-auto flex items-center gap-gutter-sm md:gap-gutter-md bg-surface-lowest/95 border border-outline-variant rounded-md p-gutter-sm md:px-gutter-md md:py-gutter-sm shadow-sm">
              <div className="bg-surface-lowest rounded p-1 shrink-0">
                <DepartmentLogo
                  className="h-8 md:h-9 w-auto object-contain"
                  alt="CSIT Emblem"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-label-lg md:text-title-md text-on-surface leading-snug">
                  Acropolis Institute of Technology and Research
                </span>
                <span className="font-mono text-mono-sm text-primary">
                  Batch 2024–2028 · Mangliya, Indore
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Department of Cyber Security (CSIT)
              </h1>
              <p className="font-body text-body-md md:text-body-lg text-on-surface max-w-prose text-pretty">
                <span className="md:hidden">
                  Official student portfolio directory for the 2024–2028 cohort. Explore security
                  projects and verified student profiles.
                </span>
                <span className="hidden md:inline">
                  Official student portfolio directory for the 2024–2028 undergraduate cohort.
                  Discover security research, defensive engineering projects, and verified developer
                  profiles.
                </span>
              </p>
            </div>

            <div className="w-full sm:w-auto flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={onEnterDirectory}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md min-h-[48px] rounded bg-primary text-on-primary shadow-lg shadow-primary-container/25 hover:bg-primary-container hover:text-on-primary-container hover:-translate-y-0.5 transition-[transform,background-color,box-shadow,color] duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 whitespace-nowrap cursor-pointer"
              >
                <ShieldUser className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span className="font-label text-label-lg">Enter Student Directory</span>
                <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section
        aria-label="Batch statistics"
        className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          <article className="h-full bg-surface-container border border-outline-variant md:hover:border-primary-container md:hover:-translate-y-0.5 md:hover:shadow-md rounded-md p-gutter-md md:p-gutter-lg flex flex-row-reverse md:flex-col items-center md:items-stretch justify-between gap-gutter-md md:gap-gutter-xs transition-[transform,border-color,box-shadow] duration-state-change ease-state-change">
            <header className="flex items-center justify-between gap-gutter-sm">
              <span className="hidden md:inline font-headline text-display-lg text-primary tabular-nums">
                {BATCH_STATS.totalStudents}
              </span>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-secondary-container text-on-primary-container shrink-0">
                <Users className="w-5 h-5" aria-hidden="true" />
              </span>
            </header>
            <div className="min-w-0">
              <h2 className="font-title text-title-md md:text-title-lg text-on-surface">
                <span className="md:hidden tabular-nums">{BATCH_STATS.totalStudents} Students</span>
                <span className="hidden md:inline">Students</span>
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                <span className="md:hidden">CSIT Cyber Security Cohort</span>
                <span className="hidden md:inline">Enrolled in CSIT Cyber Security</span>
              </p>
            </div>
          </article>

          <article className="h-full bg-surface-container border border-outline-variant md:hover:border-primary-container md:hover:-translate-y-0.5 md:hover:shadow-md rounded-md p-gutter-md md:p-gutter-lg flex flex-row-reverse md:flex-col items-center md:items-stretch justify-between gap-gutter-md md:gap-gutter-xs transition-[transform,border-color,box-shadow] duration-state-change ease-state-change">
            <header className="flex items-center justify-between gap-gutter-sm">
              <span className="hidden md:inline font-headline text-display-lg text-accent-emerald tabular-nums">
                {BATCH_STATS.programYears}
              </span>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-accent-emerald-container text-accent-emerald shrink-0">
                <CalendarDays className="w-5 h-5" aria-hidden="true" />
              </span>
            </header>
            <div className="min-w-0">
              <h2 className="font-title text-title-md md:text-title-lg text-on-surface">
                <span className="md:hidden tabular-nums">{BATCH_STATS.programYears} Years</span>
                <span className="hidden md:inline">Years</span>
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                <span className="md:hidden">B.Tech Program (2024–2028)</span>
                <span className="hidden md:inline">B.Tech Academic Program (2024–2028)</span>
              </p>
            </div>
          </article>

          <article className="h-full bg-surface-container border border-outline-variant md:hover:border-primary-container md:hover:-translate-y-0.5 md:hover:shadow-md rounded-md p-gutter-md md:p-gutter-lg flex flex-row-reverse md:flex-col items-center md:items-stretch justify-between gap-gutter-md md:gap-gutter-xs transition-[transform,border-color,box-shadow] duration-state-change ease-state-change">
            <header className="flex items-center justify-between gap-gutter-sm">
              <span className="hidden md:inline font-headline text-display-lg text-tertiary tabular-nums">
                {BATCH_STATS.batchCount}
              </span>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-tertiary-container text-on-tertiary-container shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
            </header>
            <div className="min-w-0">
              <h2 className="font-title text-title-md md:text-title-lg text-on-surface">
                <span className="md:hidden tabular-nums">{BATCH_STATS.batchCount} Batch</span>
                <span className="hidden md:inline">Batch</span>
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                <span className="md:hidden">Unified Student Directory</span>
                <span className="hidden md:inline">Unified Cyber Security Cohort</span>
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Portfolio Update Status Section */}
      <section
        aria-label="Portfolio submission status"
        className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pb-gutter-lg md:pb-gutter-xl"
      >
        <div className="bg-surface-low border border-outline-variant rounded-md p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Portfolio Update Status
              </h2>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                {updatedCount} of {BATCH_STATS.totalStudents} students updated ·{' '}
                {pendingStudents.length} not updated yet
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPendingList((prev) => !prev)}
              aria-expanded={showPendingList}
              aria-controls="pending-students-panel"
              className="self-start sm:self-auto inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[38px] rounded bg-surface-container text-primary border border-outline-variant hover:border-primary font-label text-label-md whitespace-nowrap transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 cursor-pointer"
            >
              <span>{showPendingList ? 'Hide Pending Names' : 'Show Pending Names'}</span>
              {showPendingList ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Two-column counts + subtle completion bar */}
          <div className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
              <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Portfolio Updated
                  </span>
                  <div className="flex items-baseline gap-gutter-sm">
                    <span className="font-headline text-display-lg-mobile md:text-headline-lg text-accent-emerald tabular-nums">
                      {updatedCount}
                    </span>
                    <span className="font-mono text-mono-sm text-accent-emerald tabular-nums">
                      {updatedPercent}% of batch
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-accent-emerald-container text-accent-emerald shrink-0">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>

              <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Not Updated Yet
                  </span>
                  <div className="flex items-baseline gap-gutter-sm">
                    <span className="font-headline text-display-lg-mobile md:text-headline-lg text-tertiary tabular-nums">
                      {pendingStudents.length}
                    </span>
                    <span className="font-mono text-mono-sm text-tertiary tabular-nums">
                      {pendingPercent}% of batch
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-tertiary-container text-on-tertiary-container shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div
              role="progressbar"
              aria-valuenow={updatedPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${updatedPercent}% of students have updated their portfolio`}
              className="w-full h-2 rounded-full bg-surface-high overflow-hidden"
            >
              <div
                className="h-full bg-accent-emerald transition-all duration-surface-enter ease-surface-enter"
                style={{ width: `${updatedPercent}%` }}
              />
            </div>
          </div>

          {/* Pending student names list */}
          {showPendingList && (
            <div
              id="pending-students-panel"
              className="border-t border-outline-variant pt-gutter-lg flex flex-col gap-gutter-md"
            >
              <h3 className="font-title text-title-md text-on-surface tabular-nums">
                Students Not Updated Yet ({pendingStudents.length})
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-gutter-lg divide-y divide-outline-variant/60 sm:divide-y-0">
                {pendingStudents.map((student) => (
                  <li
                    key={student.id}
                    className="py-gutter-sm sm:border-b sm:border-outline-variant/60 flex items-center justify-between gap-gutter-sm min-w-0"
                  >
                    <span className="font-body text-body-md text-on-surface truncate">
                      <span className="font-mono text-mono-sm text-outline tabular-nums mr-gutter-sm">
                        {String(student.id).padStart(2, '0')}
                      </span>
                      {formatStudentName(student.name)}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">
                      {student.enrollment}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Welcome Section */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pb-gutter-xl md:pb-section">
        <div className="bg-surface-low border border-outline-variant rounded-md p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="md:col-span-8 flex flex-col gap-gutter-sm md:gap-gutter-md min-w-0">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Welcome to the CSIT Student Showcase
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              Students in the Department of Cyber Security (CSIT) at Acropolis Institute of
              Technology and Research use this directory to showcase their technical projects,
              security lab write-ups, and personal developer profiles.
            </p>
            <p className="hidden md:block font-body text-body-md text-on-surface-variant text-pretty">
              Recruiters, faculty, and peers can search by student name or enrollment ID, filter
              across the cohort, and open live student portfolios in one structured index.
            </p>
          </div>

          <div className="hidden md:flex md:col-span-4 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex-col gap-gutter-sm min-w-0">
            <div className="flex items-center gap-gutter-sm text-primary">
              <Terminal className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-md">DIRECTORY ACCESS</span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Browse all {BATCH_STATS.totalStudents} student entries, filter by group, and open
              verified portfolio links.
            </p>
            <button
              type="button"
              onClick={onEnterDirectory}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-primary-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 rounded self-start whitespace-nowrap cursor-pointer"
            >
              <span>Open Directory</span>
              <ChevronRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
