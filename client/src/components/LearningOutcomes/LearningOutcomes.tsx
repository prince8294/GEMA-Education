import { LEARNING_OUTCOMES } from '../../data/constants';

export function LearningOutcomes() {
  return (
    <section
      id="outcomes"
      className="relative py-20 sm:py-28"
      aria-labelledby="outcomes-heading"
    >
      {/* Background accent */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-brand-900/10 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-accent-300">
            What You&apos;ll Learn
          </span>
          <h2 id="outcomes-heading" className="section-heading mt-4">
            Skills for Tomorrow
          </h2>
          <p className="section-subheading mx-auto">
            Our curriculum blends theory with hands-on projects so every child learns by doing.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_OUTCOMES.map((outcome, index) => (
            <article
              key={outcome.id}
              className="glass-card-hover group relative overflow-hidden p-6"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Hover gradient overlay */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-500/0 to-accent-500/0 opacity-0 transition-opacity duration-300 group-hover:from-brand-500/5 group-hover:to-accent-500/5 group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="relative">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-2xl transition-transform duration-300 group-hover:scale-110"
                  role="img"
                  aria-label={outcome.title}
                >
                  {outcome.icon}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {outcome.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {outcome.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
