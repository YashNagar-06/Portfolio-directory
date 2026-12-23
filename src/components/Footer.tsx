export function Footer() {
  return (
    <footer className="bg-surface-lowest border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg flex flex-col md:flex-row items-center justify-between gap-gutter-xs md:gap-gutter-md text-center md:text-left">
        <p className="font-body text-body-md text-on-surface-variant">
          Made By Yash Nagar
        </p>
        <p className="hidden md:block font-mono text-mono-sm text-outline">
          Acropolis Institute of Technology and Research · Indore
        </p>
      </div>
    </footer>
  );
}
