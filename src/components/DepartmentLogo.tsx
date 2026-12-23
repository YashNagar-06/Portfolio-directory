import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { ASSETS } from '../data/students';

interface DepartmentLogoProps {
  className?: string;
  alt?: string;
}

export function DepartmentLogo({
  className = 'h-8 w-auto object-contain',
  alt = 'CSIT Department Logo',
}: DepartmentLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="inline-flex items-center justify-center w-8 h-8 rounded bg-secondary-container text-primary border border-outline-variant shrink-0"
        aria-label={alt}
      >
        <ShieldCheck className="w-5 h-5" aria-hidden="true" />
      </span>
    );
  }

  return (
    <img
      src={ASSETS.logoUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
