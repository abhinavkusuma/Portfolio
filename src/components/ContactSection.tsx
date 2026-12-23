import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  buildMailtoHref,
  hasValidationErrors,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/portfolioLogic';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [composedHref, setComposedHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const initials = PROFILE.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = { name, email, subject: '', message };
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      setComposedHref(null);
      return;
    }

    const href = buildMailtoHref(PROFILE.email, values);
    setComposedHref(href);
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-slate-800/80 bg-[#060C12]"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        {/* Centered Gradient Heading */}
        <div className="mb-12 text-center">
          <h2 className="font-studio-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Let&apos;s{' '}
            <span className="bg-gradient-to-r from-[#2DD4BF] via-[#10B981] to-[#3B82F6] bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <div
            className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#34D399] to-[#3B82F6]"
            aria-hidden="true"
          />
          <p className="mx-auto mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-slate-400">
            Open to QA Engineer and Test Automation roles.
          </p>
        </div>

        {/* Two-Column Reference Layout */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Details Stack */}
          <div className="space-y-4 lg:col-span-5">
            {/* Profile Summary Card (monogram badge instead of profile photo) */}
            <div className="flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#0B121C] p-5">
              <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/10 font-studio-display text-lg font-bold text-emerald-300"
              >
                {initials}
              </div>
              <div className="min-w-0 space-y-0.5">
                <p className="font-studio-display text-lg font-bold text-white">
                  {PROFILE.name}
                </p>
                <p className="text-sm font-medium text-sky-400">
                  {PROFILE.role} · {PROFILE.experienceYears}
                </p>
                <p className="text-xs font-medium text-emerald-400">
                  Open to QA &amp; Automation Roles
                </p>
              </div>
            </div>

            {/* Email Card with Copy Button */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800/90 bg-[#0B121C] p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <Mail
                  className="h-5 w-5 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tracking-[0.08em] text-slate-400 uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm sm:text-[15px] font-semibold text-white transition-colors hover:text-emerald-400"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0F1824] text-slate-300 transition-colors hover:border-emerald-400/60 hover:text-emerald-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                {copied ? (
                  <Check
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-[#0B121C] p-5 transition-colors hover:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Phone
                className="h-5 w-5 shrink-0 text-sky-400"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-medium tracking-[0.08em] text-slate-400 uppercase">
                  Phone
                </p>
                <p className="text-sm sm:text-[15px] font-semibold tabular-nums text-white">
                  {PROFILE.phone}
                </p>
              </div>
            </a>

            {/* Location Card */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-[#0B121C] p-5">
              <MapPin
                className="h-5 w-5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-medium tracking-[0.08em] text-slate-400 uppercase">
                  Location
                </p>
                <p className="text-sm sm:text-[15px] font-semibold text-white">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            {/* Social Profile Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B121C] px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400/60 hover:text-white"
              >
                <span>LinkedIn Profile</span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-sky-400"
                  aria-hidden="true"
                />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B121C] px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-emerald-400/60 hover:text-white"
              >
                <span>GitHub</span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-emerald-400"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Send a Message Card */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0B121C] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-studio-display text-xl sm:text-2xl font-bold text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Opens a pre-filled email to {PROFILE.email}.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-inline-name"
                    className="block text-xs font-medium text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-inline-name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                      if (composedHref) setComposedHref(null);
                    }}
                    placeholder="Recruiter / Hiring Manager"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-lg border border-slate-700/80 bg-[#060C12] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-inline-email"
                    className="block text-xs font-medium text-slate-200"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-inline-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                      if (composedHref) setComposedHref(null);
                    }}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-lg border border-slate-700/80 bg-[#060C12] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-inline-message"
                  className="block text-xs font-medium text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-inline-message"
                  rows={5}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                    if (composedHref) setComposedHref(null);
                  }}
                  placeholder="Share role details, interview availability, or project QA requirements..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-lg border border-slate-700/80 bg-[#060C12] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                />
                {errors.message && (
                  <p className="text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#34D399] to-[#3B82F6] px-6 py-2.5 text-sm font-semibold text-[#051018] whitespace-nowrap transition-opacity hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B121C]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>

                {composedHref && (
                  <a
                    href={composedHref}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 underline decoration-emerald-400/50 underline-offset-4 hover:text-emerald-300"
                  >
                    <span>Open draft in your mail app</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
