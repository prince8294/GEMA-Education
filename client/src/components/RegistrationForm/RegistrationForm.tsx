import { useState, type FormEvent, type ChangeEvent } from 'react';
import type { EnquiryFormData, FormErrors } from '../../types';
import { submitEnquiry } from '../../api/enquiry';
import { validateEnquiryForm, hasErrors } from '../../utils/validation';
import { WORKSHOP } from '../../data/constants';

const INITIAL_FORM: EnquiryFormData = { name: '', email: '', phone: '' };

export function RegistrationForm() {
  const [form, setForm] = useState<EnquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const fieldErrors = validateEnquiryForm({ ...form, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name as keyof FormErrors] }));
    }
  };

  const handleBlur = (field: keyof EnquiryFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldErrors = validateEnquiryForm(form);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validateEnquiryForm(form);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, phone: true });

    if (hasErrors(validationErrors)) return;

    setIsSubmitting(true);

    try {
      await submitEnquiry(form);
      setIsSuccess(true);
      setForm(INITIAL_FORM);
      setTouched({});
      setErrors({});
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section id="register" className="relative py-20 sm:py-28" aria-labelledby="register-heading">
        <div className="mx-auto max-w-lg px-4 sm:px-6">
          <div className="glass-card p-8 text-center sm:p-10" role="status">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
              <svg className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 id="register-heading" className="font-display text-2xl font-bold text-white">
              You&apos;re Enrolled!
            </h2>
            <p className="mt-3 text-slate-400">
              Thank you for registering for the {WORKSHOP.title}. We&apos;ll send confirmation details to your email shortly.
            </p>
            <button
              type="button"
              onClick={() => setIsSuccess(false)}
              className="btn-secondary mt-8"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="relative py-20 sm:py-28" aria-labelledby="register-heading">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/20 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-lg px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-block rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-green-300">
            Limited Seats
          </span>
          <h2 id="register-heading" className="section-heading mt-4">
            Enroll Today
          </h2>
          <p className="section-subheading mx-auto">
            Fill in your details and we&apos;ll get back to you with enrollment confirmation.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-card mt-10 space-y-5 p-6 sm:p-8"
          aria-label="Workshop registration form"
        >
          {/* Full Name */}
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
              Full Name <span className="text-accent-400" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={handleChange}
              onBlur={() => handleBlur('name')}
              className={`input-field ${errors.name && touched.name ? 'input-error' : ''}`}
              placeholder="Enter your full name"
              aria-invalid={!!(errors.name && touched.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && touched.name && (
              <p id="name-error" className="mt-1.5 text-xs text-red-400" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
              Email Address <span className="text-accent-400" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              onBlur={() => handleBlur('email')}
              className={`input-field ${errors.email && touched.email ? 'input-error' : ''}`}
              placeholder="you@example.com"
              aria-invalid={!!(errors.email && touched.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && touched.email && (
              <p id="email-error" className="mt-1.5 text-xs text-red-400" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-300">
              Phone Number <span className="text-accent-400" aria-hidden="true">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={form.phone}
              onChange={handleChange}
              onBlur={() => handleBlur('phone')}
              className={`input-field ${errors.phone && touched.phone ? 'input-error' : ''}`}
              placeholder="9876543210"
              aria-invalid={!!(errors.phone && touched.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && touched.phone && (
              <p id="phone-error" className="mt-1.5 text-xs text-red-400" role="alert">
                {errors.phone}
              </p>
            )}
          </div>

          {submitError && (
            <div className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300" role="alert">
              {submitError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
            aria-busy={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Submitting…
              </>
            ) : (
              <>
                Enroll Now — {WORKSHOP.fee}
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </>
            )}
          </button>

          <p className="text-center text-xs text-slate-500">
            By enrolling, you agree to receive workshop-related communications.
          </p>
        </form>
      </div>
    </section>
  );
}
