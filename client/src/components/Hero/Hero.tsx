import { WORKSHOP } from '../../data/constants';
import { useScrollTo } from '../../hooks/useScrollTo';

export function Hero() {
  const scrollTo = useScrollTo();

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-hero-gradient pt-24"
      aria-labelledby="hero-heading"
    >
      {/* Decorative orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 top-1/4 h-72 w-72 animate-float rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-96 w-96 animate-float rounded-full bg-accent-500/15 blur-3xl animate-delay-300" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 animate-pulse-soft rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="animate-fade-in opacity-0 mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm sm:text-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
          </span>
          Enrolling Now · Starts {WORKSHOP.startDate}
        </div>

        {/* Title */}
        <h1
          id="hero-heading"
          className="animate-slide-up opacity-0 animate-delay-100 font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="bg-gradient-to-r from-white via-brand-200 to-accent-300 bg-clip-text text-transparent">
            {WORKSHOP.title}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="animate-slide-up opacity-0 animate-delay-200 mt-6 font-display text-xl font-semibold text-brand-300 sm:text-2xl">
          {WORKSHOP.subtitle}
        </p>

        {/* Description */}
        <p className="animate-slide-up opacity-0 animate-delay-300 mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {WORKSHOP.description}
        </p>

        {/* Stats row */}
        <div className="animate-slide-up opacity-0 animate-delay-400 mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {[
            { label: 'Age', value: WORKSHOP.ageGroup },
            { label: 'Duration', value: WORKSHOP.duration },
            { label: 'Fee', value: WORKSHOP.fee },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-card flex min-w-[120px] flex-col items-center px-6 py-4"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {stat.label}
              </span>
              <span className="mt-1 font-display text-lg font-bold text-white">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="animate-slide-up opacity-0 animate-delay-500 mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <button type="button" onClick={() => scrollTo('register')} className="btn-primary">
            Enroll Now
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <button type="button" onClick={() => scrollTo('details')} className="btn-secondary">
            View Details
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
