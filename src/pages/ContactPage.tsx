import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Loader2, MessageCircle } from 'lucide-react';
import type { ContactFormErrors, ContactFormValues } from '../types/portfolio';
import { DESIGNER_PROFILE } from '../data/portfolioData';
import { formatPhoneDisplay, validateContactForm } from '../utils/portfolio';
import { MagneticButton } from '../components/MagneticButton';

const PROJECT_TYPE_OPTIONS = [
  'Brand Identity',
  'Packaging',
  'Social Media',
  'Editorial / Poster',
  'UI / Web',
  'Illustration',
];

const COUNTRY_CODES = [
  { code: '+91', label: 'IN +91' },
  { code: '+1', label: 'US +1' },
  { code: '+44', label: 'UK +44' },
  { code: '+971', label: 'AE +971' },
  { code: '+65', label: 'SG +65' },
  { code: '+61', label: 'AU +61' },
  { code: '+49', label: 'DE +49' },
];

export function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    projectTypes: ['Brand Identity'],
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
    } catch {
      // Clipboard fallback ignored in restricted contexts
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const toggleProjectType = (type: string) => {
    setValues((prev) => {
      const exists = prev.projectTypes.includes(type);
      const next = exists
        ? prev.projectTypes.filter((t) => t !== type)
        : [...prev.projectTypes, type];
      return { ...prev, projectTypes: next };
    });
    setErrors((prev) => ({ ...prev, projectTypes: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitError(null);
      setShakeTrigger((prev) => prev + 1);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string;
          errors?: ContactFormErrors;
        };
        if (data.errors) {
          setErrors(data.errors);
          setShakeTrigger((prev) => prev + 1);
        } else {
          setSubmitError(data.error || 'Could not send inquiry right now. Please try again.');
        }
        setStatus('idle');
        return;
      }

      setStatus('submitted');
    } catch {
      setSubmitError('Network error while sending inquiry. Please try again.');
      setStatus('idle');
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-32 pb-20 md:px-10 md:pt-40">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        {/* Left Side: Details & Quick Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-12">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-[#D63E1C] dark:text-[#FF785A]">
              {DESIGNER_PROFILE.availability}
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
              Let&apos;s create something{' '}
              <span className="font-editorial italic font-normal text-[#FF5A36]">great.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--muted)]">
              Have a brand launch, packaging refresh, or editorial commission in mind? Share a few notes and I&apos;ll reply within 24 hours.
            </p>
          </div>

          <div className="space-y-8 border-t border-[var(--border)] pt-8">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                Email
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${DESIGNER_PROFILE.email}`}
                  className="font-display text-xl font-medium hover:text-[#FF5A36] transition-colors"
                >
                  {DESIGNER_PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono-code text-xs hover:border-[#FF5A36] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#FF5A36]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  Phone &amp; WhatsApp
                </p>
                <div className="mt-2 flex flex-col gap-2">
                  <a
                    href={DESIGNER_PROFILE.phoneHref}
                    className="font-mono-code text-sm hover:text-[#FF5A36] transition-colors w-fit"
                  >
                    {DESIGNER_PROFILE.phoneDisplay}
                  </a>
                  <a
                    href={DESIGNER_PROFILE.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D63E1C] dark:text-[#FF785A] hover:underline w-fit"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div>
                <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  Location
                </p>
                <p className="mt-2 text-sm font-medium">{DESIGNER_PROFILE.location}</p>
              </div>
            </div>

            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                Social
              </p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {DESIGNER_PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium hover:text-[#FF5A36] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Contact Form */}
        <div className="lg:col-span-7">
          {status === 'submitted' ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-8 md:p-12"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF5A36] text-[#111111]">
                <Check className="h-7 w-7" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                Thank you, {values.name.trim()}.
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-[var(--muted)]">
                Your brief has been prepared for {DESIGNER_PROFILE.email}. I&apos;ll review your scope and get back to you within one business day.
              </p>

              <dl className="mt-8 space-y-3 border-t border-[var(--border)] pt-6 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="font-mono-code text-xs text-[var(--muted)]">PROJECT TYPE</dt>
                  <dd className="font-medium text-right">{values.projectTypes.join(', ')}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono-code text-xs text-[var(--muted)]">PHONE</dt>
                  <dd className="font-mono-code text-right">
                    {formatPhoneDisplay(values.countryCode, values.phone)}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton
                  variant="primary"
                  onClick={() => {
                    setStatus('idle');
                    setValues({
                      name: '',
                      email: '',
                      countryCode: '+91',
                      phone: '',
                      projectTypes: ['Brand Identity'],
                      message: '',
                    });
                  }}
                >
                  Send Another Inquiry
                </MagneticButton>
              </div>
            </motion.div>
          ) : (
            <form
              key={shakeTrigger}
              onSubmit={handleSubmit}
              noValidate
              className={`rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-12 space-y-8 ${
                shakeTrigger > 0 && Object.keys(errors).length > 0 ? 'animate-shake' : ''
              }`}
            >
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="relative">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-code text-xs uppercase tracking-[0.15em] text-[var(--muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Aarav Mehta"
                    className="mt-2 w-full border-b border-[var(--border)] bg-transparent py-3 text-base text-[var(--text)] placeholder:text-[var(--muted)]/55 focus:border-[#FF5A36] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-2 text-xs font-medium text-[#D63E1C] dark:text-[#FF785A]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="relative">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-code text-xs uppercase tracking-[0.15em] text-[var(--muted)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="aarav@company.com"
                    className="mt-2 w-full border-b border-[var(--border)] bg-transparent py-3 text-base text-[var(--text)] placeholder:text-[var(--muted)]/55 focus:border-[#FF5A36] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-2 text-xs font-medium text-[#D63E1C] dark:text-[#FF785A]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone Number with Country Code */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block font-mono-code text-xs uppercase tracking-[0.15em] text-[var(--muted)]"
                >
                  Phone Number
                </label>
                <div className="mt-2 flex items-end gap-3">
                  <select
                    id="contact-country-code"
                    aria-label="Country code"
                    value={values.countryCode}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, countryCode: e.target.value }))
                    }
                    className="shrink-0 border-b border-[var(--border)] bg-transparent py-3 pr-2 font-mono-code text-sm text-[var(--text)] focus:border-[#FF5A36] focus:outline-none transition-colors cursor-pointer"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option
                        key={c.code}
                        value={c.code}
                        className="bg-[var(--bg)] text-[var(--text)]"
                      >
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="tel"
                    value={values.phone}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="90532 79706"
                    className="w-full border-b border-[var(--border)] bg-transparent py-3 text-base text-[var(--text)] placeholder:text-[var(--muted)]/55 focus:border-[#FF5A36] focus:outline-none transition-colors"
                  />
                </div>
                {errors.phone && (
                  <p role="alert" className="mt-2 text-xs font-medium text-[#D63E1C] dark:text-[#FF785A]">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Project Type Capsules (50px radius) */}
              <div>
                <span className="block font-mono-code text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
                  Project Type
                </span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {PROJECT_TYPE_OPTIONS.map((type) => {
                    const selected = values.projectTypes.includes(type);
                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleProjectType(type)}
                        className={`rounded-[50px] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selected
                            ? 'bg-[#FF5A36] text-[#111111]'
                            : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[#FF5A36]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
                {errors.projectTypes && (
                  <p role="alert" className="mt-2 text-xs font-medium text-[#D63E1C] dark:text-[#FF785A]">
                    {errors.projectTypes}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-code text-xs uppercase tracking-[0.15em] text-[var(--muted)]"
                >
                  Tell Me About Your Project
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share your timeline, goals, and what you'd like to design together..."
                  className="mt-2 w-full resize-y border-b border-[var(--border)] bg-transparent py-3 text-base text-[var(--text)] placeholder:text-[var(--muted)]/55 focus:border-[#FF5A36] focus:outline-none transition-colors"
                />
                {errors.message && (
                  <p role="alert" className="mt-2 text-xs font-medium text-[#D63E1C] dark:text-[#FF785A]">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#D63E1C]/40 bg-[#FF5A36]/10 px-4 py-3 text-sm font-medium text-[#D63E1C] dark:text-[#FF785A]"
                >
                  {submitError}
                </p>
              )}

              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  variant="primary"
                  showArrow={status !== 'submitting'}
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </MagneticButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
