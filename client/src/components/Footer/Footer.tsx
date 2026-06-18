import { WORKSHOP, NAV_LINKS } from '../../data/constants';
import { useScrollTo } from '../../hooks/useScrollTo';

export function Footer() {
  const scrollTo = useScrollTo();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-slate-950/80" aria-label="Site footer">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">
                AI
              </span>
              <span className="font-display text-sm font-semibold text-white">
                {WORKSHOP.title}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              Empowering the next generation of innovators through AI and robotics education.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-slate-500 transition-colors hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Workshop Details
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-500">
              <li>Ages: {WORKSHOP.ageGroup}</li>
              <li>Duration: {WORKSHOP.duration}</li>
              <li>Starts: {WORKSHOP.startDate}</li>
              <li>Fee: {WORKSHOP.fee}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-slate-600">
            &copy; {year} {WORKSHOP.title}. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Made with passion for young innovators.
          </p>
        </div>
      </div>
    </footer>
  );
}
