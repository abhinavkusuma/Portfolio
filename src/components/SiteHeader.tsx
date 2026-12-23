import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface SiteHeaderProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export function SiteHeader({ onOpenContact }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060C12]/90 text-slate-100 font-studio-body backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-end md:justify-between gap-8 px-6 md:px-10">
        {/* Spacer to keep navigation links centered on desktop */}
        <div className="hidden md:block w-[124px] shrink-0" aria-hidden="true" />

        {/* Zone 2: 4 single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-slate-300 transition-colors duration-150 hover:text-emerald-400 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060C12] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-md bg-emerald-400 px-5 py-2 text-sm font-semibold text-[#041410] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060C12]"
          >
            Get in touch
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-slate-200 hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-800 bg-[#060C12] px-6 py-4 space-y-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center text-sm font-medium text-slate-200 transition-colors hover:text-emerald-400"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
            className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-md bg-emerald-400 px-4 py-2 text-sm font-semibold text-[#041410] transition-colors hover:bg-emerald-300 cursor-pointer"
          >
            Get in touch
          </button>
        </nav>
      )}
    </header>
  );
}
