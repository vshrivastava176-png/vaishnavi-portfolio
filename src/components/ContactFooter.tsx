import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PROFILE_DATA } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formState, setFormState] = useState<'idle' | 'error' | 'submitted'>('idle');
  const [errorText, setErrorText] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.emailPlaceholder);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormState('error');
      setErrorText('Please complete your name, email address, and message before submitting.');
      return;
    }
    setFormState('submitted');
    setErrorText('');
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <footer id="contact" className="bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#2563EB]">
              07. Contact
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
              Let&apos;s connect and collaborate.
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-[1.7] text-[#475569]">
              Open to student developer collaborations, hackathon teams, and learning opportunities
              in software development and AI/ML.
            </p>

            <div className="mt-8 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FAFAFB] text-[#0F172A]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#64748B]">
                      Email (Placeholder until provided)
                    </p>
                    <p className="truncate text-sm font-semibold text-[#0F172A]">
                      {PROFILE_DATA.contact.emailPlaceholder}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy placeholder email address"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FAFAFB] px-3 py-1.5 text-xs font-medium text-[#0F172A] whitespace-nowrap shrink-0 transition-colors hover:border-[#0F172A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE_DATA.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[#FAFAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FAFAFB] text-[#0F172A] group-hover:text-[#2563EB]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#64748B]">GitHub</p>
                    <p className="truncate text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                      github.com/{PROFILE_DATA.contact.githubHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#64748B] group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_DATA.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[#FAFAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FAFAFB] text-[#0F172A] group-hover:text-[#2563EB]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#64748B]">LinkedIn</p>
                    <p className="truncate text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                      {PROFILE_DATA.contact.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#64748B] group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E2E8F0] bg-[#FAFAFB] p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                Leave a note below or reach out directly via LinkedIn or GitHub.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (formState !== 'idle') setFormState('idle');
                    }}
                    placeholder="Alex Sharma"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      if (formState !== 'idle') setFormState('idle');
                    }}
                    placeholder="name@example.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formState !== 'idle') setFormState('idle');
                  }}
                  placeholder="Share project ideas, internship details, or a quick hello..."
                  className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              {formState === 'error' && (
                <p role="alert" className="mt-3 text-xs font-medium text-[#DC2626]">
                  {errorText}
                </p>
              )}

              {formState === 'submitted' && (
                <p role="status" className="mt-3 text-xs font-medium text-[#2563EB]">
                  Thank you for reaching out. Once Vaishnavi connects her email address, direct
                  replies can be routed to her inbox—in the meantime, feel free to message her on
                  LinkedIn.
                </p>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0] pt-8 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE_DATA.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="#home"
              className="font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
            >
              Back to Top
            </a>
            <a
              href={PROFILE_DATA.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
            >
              GitHub
            </a>
            <a
              href={PROFILE_DATA.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
