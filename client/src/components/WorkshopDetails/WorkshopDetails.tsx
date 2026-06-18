import type { WorkshopDetail } from '../../types';
import { WORKSHOP_DETAILS } from '../../data/constants';

const ICONS: Record<WorkshopDetail['icon'], JSX.Element> = {
  age: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  duration: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  mode: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  fee: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  date: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
};

const GRADIENTS = [
  'from-brand-500/20 to-brand-600/5',
  'from-accent-500/20 to-accent-600/5',
  'from-cyan-500/20 to-cyan-600/5',
  'from-violet-500/20 to-violet-600/5',
  'from-emerald-500/20 to-emerald-600/5',
];

export function WorkshopDetails() {
  return (
    <section id="details" className="relative py-20 sm:py-28" aria-labelledby="details-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-300">
            Workshop Info
          </span>
          <h2 id="details-heading" className="section-heading mt-4">
            Everything You Need to Know
          </h2>
          <p className="section-subheading mx-auto">
            A structured, fun, and accessible program designed for young innovators.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {WORKSHOP_DETAILS.map((detail, index) => (
            <article
              key={detail.id}
              className="glass-card-hover group relative overflow-hidden p-6 text-center"
            >
              <div
                className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${GRADIENTS[index % GRADIENTS.length]} text-brand-300 transition-transform duration-300 group-hover:scale-110`}
              >
                {ICONS[detail.icon]}
              </div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {detail.label}
              </h3>
              <p className="mt-2 font-display text-xl font-bold text-white">{detail.value}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
