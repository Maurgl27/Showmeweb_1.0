import { useState, type FormEvent } from 'react';
import { ChevronDown, CheckCircle2, Send, ArrowUp } from 'lucide-react';
import type { SiteContent } from '../data/content';
import { SatelliteLogo } from './Navbar';

interface ResourcesAndContactProps {
  resources: SiteContent['resources'];
  contact: SiteContent['contact'];
  footer: SiteContent['footer'];
  nav: SiteContent['nav'];
}

export function ResourcesAndContact({
  resources,
  contact,
  footer,
  nav,
}: ResourcesAndContactProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
    }, 450);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setStatus('idle');
  };

  return (
    <>
      {/* SECTION 7: Resources & FAQ (#062122) */}
      <section id="resources" className="border-b border-hairline bg-[#062122] py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#9EFF34]">
              {resources.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl text-[#F4E0D9] sm:text-4xl lg:text-5xl">
              {resources.title}
            </h2>
            <p className="mt-4 text-base text-[#F4E0D9]/80">{resources.subtitle}</p>
          </div>

          <div className="mt-12 space-y-3.5">
            {resources.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#9EFF34]/65 bg-[#1a5354]/30'
                      : 'border-hairline bg-[#1a5354]/14 hover:border-[#F4E0D9]/45'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-[var(--font-display)] text-lg font-semibold text-[#F4E0D9]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9EFF34] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-hairline px-6 pt-4 pb-5 text-sm leading-relaxed text-[#F4E0D9]/85 sm:text-base">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: Contact (#1a5354) */}
      <section id="contact" className="border-b border-hairline bg-[#1a5354] py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#9EFF34]">
              {contact.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl text-[#F4E0D9] sm:text-4xl lg:text-5xl">
              {contact.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F4E0D9]/85">{contact.subtitle}</p>

            <div className="mt-8 space-y-4">
              {contact.highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-xl border border-hairline bg-[#062122]/45 px-5 py-3.5"
                >
                  <div className="text-[11px] font-semibold tracking-widest text-[#9EFF34]">
                    {h.label}
                  </div>
                  <div className="mt-0.5 text-sm text-[#F4E0D9] sm:text-base">{h.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#F4E0D9]/55 bg-[#062122]/75 p-6 shadow-xl sm:p-8">
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#9EFF34]/15 text-[#9EFF34]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-2xl text-[#F4E0D9]">{contact.form.successTitle}</h3>
                  <p className="mt-2 max-w-md text-sm text-[#F4E0D9]/85 sm:text-base">
                    {contact.form.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-7 cursor-pointer rounded-full border border-[#9EFF34] px-6 py-2.5 text-sm font-semibold text-[#9EFF34] transition-colors hover:bg-[#9EFF34] hover:text-[#062122]"
                  >
                    {contact.form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-[#F4E0D9]">
                        {contact.form.name}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={contact.form.namePlaceholder}
                        className="mt-1.5 w-full rounded-lg border border-[#F4E0D9]/45 bg-[#1a5354]/45 px-4 py-3 text-sm text-[#F4E0D9] placeholder:text-[#F4E0D9]/45 focus:border-[#9EFF34] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-[#F4E0D9]">
                        {contact.form.email}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={contact.form.emailPlaceholder}
                        className="mt-1.5 w-full rounded-lg border border-[#F4E0D9]/45 bg-[#1a5354]/45 px-4 py-3 text-sm text-[#F4E0D9] placeholder:text-[#F4E0D9]/45 focus:border-[#9EFF34] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-[#F4E0D9]">
                      {contact.form.subject}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder={contact.form.subjectPlaceholder}
                      className="mt-1.5 w-full rounded-lg border border-[#F4E0D9]/45 bg-[#1a5354]/45 px-4 py-3 text-sm text-[#F4E0D9] placeholder:text-[#F4E0D9]/45 focus:border-[#9EFF34] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#F4E0D9]">
                      {contact.form.message}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={contact.form.messagePlaceholder}
                      className="mt-1.5 w-full rounded-lg border border-[#F4E0D9]/45 bg-[#1a5354]/45 px-4 py-3 text-sm text-[#F4E0D9] placeholder:text-[#F4E0D9]/45 focus:border-[#9EFF34] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#9EFF34] px-8 py-3.5 text-sm font-semibold text-[#062122] transition-all hover:bg-[#F4E0D9] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === 'sending' ? contact.form.sending : contact.form.submit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER (#062122) */}
      <footer className="bg-[#062122] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-hairline pb-10 md:flex-row md:items-center">
            <div>
              <a href="#top" className="inline-flex items-center gap-2.5">
                <SatelliteLogo className="h-8 w-8" />
                <span className="font-[var(--font-display)] text-xl font-bold tracking-[-0.04em] text-[#F4E0D9] uppercase">
                  SHOWMEWHERE
                </span>
              </a>
              <p className="mt-3 max-w-sm text-sm text-[#F4E0D9]/70">{footer.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#F4E0D9]/80">
              <a href="#services" className="hover:text-[#9EFF34]">
                {nav.services}
              </a>
              <a href="#portfolio" className="hover:text-[#9EFF34]">
                {nav.portfolio}
              </a>
              <a href="#team" className="hover:text-[#9EFF34]">
                {nav.about}
              </a>
              <a href="#blog" className="hover:text-[#9EFF34]">
                {nav.blog}
              </a>
              <a href="#resources" className="hover:text-[#9EFF34]">
                {nav.resources}
              </a>
              <a href="#contact" className="hover:text-[#9EFF34]">
                {nav.contact}
              </a>
            </div>

            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-[#F4E0D9] transition-colors hover:border-[#9EFF34] hover:text-[#9EFF34]"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#F4E0D9]/55 sm:flex-row">
            <p>© {new Date().getFullYear()} ShowMeWhere. {footer.rights}</p>
            <p className="tracking-widest text-[#9EFF34]/80">REMOTE SENSING · GEOSPATIAL DATA SCIENCE</p>
          </div>
        </div>
      </footer>
    </>
  );
}
