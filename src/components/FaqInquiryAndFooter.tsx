import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  ACADEMIC_LEVELS,
  CONTACT_INFO,
  FAQ_ITEMS,
  KARACHI_AREAS,
} from '../data/tutoringData';
import { BrandLogo } from './TactileMarks';

export interface BookingPrefill {
  level?: string;
  subject?: string;
  mode?: 'home' | 'online';
  timestamp?: number;
}

interface FaqInquiryAndFooterProps {
  prefill: BookingPrefill;
}

export function FaqInquiryAndFooter({ prefill }: FaqInquiryAndFooterProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [studentClass, setStudentClass] = useState('O Level');
  const [tuitionMode, setTuitionMode] = useState<'home' | 'online'>('home');
  const [area, setArea] = useState('DHA (Defence)');
  const [requirements, setRequirements] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefill.timestamp) return;
    if (prefill.level) setStudentClass(prefill.level);
    if (prefill.mode) setTuitionMode(prefill.mode);
    if (prefill.subject) {
      setRequirements((prev) =>
        prev.includes(prefill.subject!)
          ? prev
          : `Interested in ${prefill.subject}`
      );
    }
    setSubmitted(false);
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid mobile or WhatsApp number (e.g. 0305-2283703).');
      return;
    }

    setSubmitted(true);
  };

  const whatsappPrefillUrl = `https://wa.me/923052283703?text=${encodeURIComponent(
    `Assalam-o-Alaikum, I would like to request a FREE demo class.\nName: ${
      name || 'Parent / Student'
    }\nPhone: ${phone || 'N/A'}\nLevel: ${studentClass}\nFormat: ${
      tuitionMode === 'home' ? `Home Tuition (${area})` : 'Online Tuition'
    }\nDetails: ${requirements || 'Please suggest a subject specialist tutor.'}`
  )}`;

  return (
    <>
      {/* SECTION 13: FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="py-16 sm:py-24 bg-white border-b border-[#E4DFD2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Intro Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#2D55D1] mb-2">
                  FAQ
                </p>
                <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#17213F] text-balance">
                  Questions parents ask.
                </h2>
                <p className="mt-3 text-base text-[#4A5372]">
                  Still deciding? Call or message us directly—we confirm free demo
                  classes within a few hours with zero obligation.
                </p>
              </div>

              <div className="bg-[#FAF6EC] border-2 border-[#17213F] rounded-2xl p-5 shadow-ink-sm space-y-4">
                <div className="text-sm font-semibold text-[#17213F]">
                  Speak directly with our Karachi academic coordinator
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#FAF6EC] bg-[#17213F] rounded-xl hover:bg-[#1C2647] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#17213F] bg-[#CFE7D6] border-2 border-[#17213F] rounded-xl hover:bg-[#FFE45C] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="lg:col-span-7 divide-y divide-[#E4DFD2] border-y border-[#E4DFD2]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q} className="py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1] rounded-lg py-1"
                    >
                      <span className="font-serif text-lg sm:text-xl text-[#17213F]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#17213F] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm sm:text-[15px] text-[#4A5372] leading-relaxed pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: CLOSING BAND & FREE DEMO INQUIRY FORM */}
      <section
        id="book-demo"
        className="paper-ruled-dark py-16 sm:py-24 text-[#FAF6EC] border-b border-[#FAF6EC]/10"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#FFE45C]">
                Free Demo Class · No fees until you are happy
              </p>
              <h2 className="font-serif text-3xl sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-[#FAF6EC] text-balance">
                Let us help you find the best tutor in Karachi.
              </h2>
              <p className="text-base text-[#A8B0C8] leading-relaxed">
                Share your class, subjects, and area or online preference. We contact
                every family within 2 hours to arrange a free demo session.
              </p>

              <div className="pt-2 space-y-2.5 text-sm text-[#FAF6EC]">
                <div className="flex items-center gap-2.5 font-mono text-xs text-[#A8B0C8]">
                  <span>100% Private</span>
                  <span aria-hidden="true">·</span>
                  <span>No Spam</span>
                  <span aria-hidden="true">·</span>
                  <span>Reply in 2 Hrs</span>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#FAF6EC]/30 bg-[#1C2647] text-sm font-medium text-[#FAF6EC] hover:border-[#FFE45C] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#FFE45C]" />
                    Call {CONTACT_INFO.phoneDisplay}
                  </a>
                  <a
                    href={whatsappPrefillUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#FAF6EC]/30 bg-[#1C2647] text-sm font-medium text-[#FAF6EC] hover:border-[#CFE7D6] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#CFE7D6]" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Flashcard Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#FAF6EC] text-[#17213F] border-2 border-[#121A33] rounded-2xl p-6 sm:p-8 shadow-[0_8px_0_0_#121A33]">
                {submitted ? (
                  <div className="py-6 space-y-5">
                    <div className="inline-flex items-center gap-2 text-[#2D55D1] font-mono text-xs uppercase tracking-wider">
                      <CheckCircle2 className="w-5 h-5" />
                      Demo Request Received
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#17213F]">
                      Thank you, {name}. We will contact you within 2 hours.
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A5372] leading-relaxed">
                      We have noted your request for{' '}
                      <span className="font-semibold text-[#17213F]">{studentClass}</span>{' '}
                      (
                      <span className="font-semibold text-[#17213F]">
                        {tuitionMode === 'home'
                          ? `Home Tuition · ${area}`
                          : 'Online Tuition'}
                      </span>
                      ) on <span className="font-mono text-[#17213F]">{phone}</span>. For
                      immediate confirmation, you can also send these details directly on
                      WhatsApp.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={whatsappPrefillUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#17213F] bg-[#CFE7D6] border-2 border-[#17213F] rounded-xl shadow-ink-sm hover:bg-[#FFE45C] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send details via WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-4 py-3 text-sm font-medium text-[#4A5372] hover:text-[#17213F] underline underline-offset-4 cursor-pointer"
                      >
                        Edit request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4DFD2]">
                      <h3 className="font-serif text-xl sm:text-2xl text-[#17213F]">
                        Request a Free Demo Class
                      </h3>
                      <span className="font-hand text-xl font-bold text-[#C43A28]">
                        Confirmed in hours
                      </span>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="px-4 py-2.5 rounded-xl bg-[#F3B6AE]/40 border border-[#C43A28] text-sm text-[#17213F] font-medium"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="demo-name"
                          className="block text-xs font-mono uppercase tracking-wider text-[#4A5372] mb-1.5"
                        >
                          Name *
                        </label>
                        <input
                          id="demo-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Parent or student name"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#E4DFD2] focus:border-[#17213F] focus:outline-none text-sm text-[#17213F]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="demo-phone"
                          className="block text-xs font-mono uppercase tracking-wider text-[#4A5372] mb-1.5"
                        >
                          Mobile / WhatsApp No *
                        </label>
                        <input
                          id="demo-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="03XX-XXXXXXX"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#E4DFD2] focus:border-[#17213F] focus:outline-none text-sm text-[#17213F]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="demo-level"
                          className="block text-xs font-mono uppercase tracking-wider text-[#4A5372] mb-1.5"
                        >
                          Class / Academic Level
                        </label>
                        <select
                          id="demo-level"
                          value={studentClass}
                          onChange={(e) => setStudentClass(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#E4DFD2] focus:border-[#17213F] focus:outline-none text-sm text-[#17213F]"
                        >
                          {ACADEMIC_LEVELS.map((lvl) => (
                            <option key={lvl.id} value={lvl.shortLabel}>
                              {lvl.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="demo-mode"
                          className="block text-xs font-mono uppercase tracking-wider text-[#4A5372] mb-1.5"
                        >
                          Tuition Format
                        </label>
                        <select
                          id="demo-mode"
                          value={tuitionMode}
                          onChange={(e) =>
                            setTuitionMode(e.target.value as 'home' | 'online')
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#E4DFD2] focus:border-[#17213F] focus:outline-none text-sm text-[#17213F]"
                        >
                          <option value="home">Home Tuition in Karachi</option>
                          <option value="online">Online Tuition (Zoom)</option>
                        </select>
                      </div>
                    </div>

                    {tuitionMode === 'home' && (
                      <div>
                        <label
                          htmlFor="demo-area"
                          className="block text-xs font-mono uppercase tracking-wider text-[#4A5372] mb-1.5"
                        >
                          Karachi Area
                        </label>
                        <select
                          id="demo-area"
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#E4DFD2] focus:border-[#17213F] focus:outline-none text-sm text-[#17213F]"
                        >
                          {KARACHI_AREAS.map((a) => (
                            <option key={a} value={a}>
                              {a}
                            </option>
                          ))}
                          <option value="Other Karachi Area">Other Karachi Area</option>
                        </select>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="demo-req"
                        className="block text-xs font-mono uppercase tracking-wider text-[#4A5372] mb-1.5"
                      >
                        Subjects &amp; Tutor Preference (e.g. Female Tutor, O Level Maths)
                      </label>
                      <textarea
                        id="demo-req"
                        rows={2}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder="e.g. O Level Maths & Physics, female home tutor preferred"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#E4DFD2] focus:border-[#17213F] focus:outline-none text-sm text-[#17213F]"
                      />
                    </div>

                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#17213F] bg-[#FFE45C] border-2 border-[#17213F] rounded-xl shadow-ink-sm hover:bg-[#FFF3B0] active:translate-y-[1px] transition-all cursor-pointer"
                      >
                        Request Free Demo Class →
                      </button>
                      <span className="text-xs font-mono text-[#4A5372]">
                        We contact you within 2 hours
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15: FOOTER */}
      <footer className="bg-[#17213F] text-[#FAF6EC] pt-14 pb-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF6EC]/15">
            {/* Brand Summary */}
            <div className="md:col-span-5 space-y-4">
              <BrandLogo onDark />
              <p className="text-sm text-[#A8B0C8] leading-relaxed max-w-sm">
                Qualified home tutors and online tutors for O Level, A Level, IGCSE,
                GCSE, Matric, Intermediate, and University students across Karachi—connecting
                families with experienced subject specialists for personalized one-to-one
                learning.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#FFE45C]">
                Navigation
              </h4>
              <ul className="space-y-2 text-sm text-[#A8B0C8]">
                <li>
                  <a href="#finder" className="hover:text-[#FAF6EC] transition-colors">
                    Find a Tutor
                  </a>
                </li>
                <li>
                  <a href="#subjects" className="hover:text-[#FAF6EC] transition-colors">
                    Subjects &amp; Levels
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#FAF6EC] transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#tuition-options" className="hover:text-[#FAF6EC] transition-colors">
                    Tuition Options
                  </a>
                </li>
                <li>
                  <a href="#book-demo" className="hover:text-[#FAF6EC] transition-colors">
                    Book Free Demo
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Details */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#FFE45C]">
                Get in Touch
              </h4>
              <ul className="space-y-3 text-sm text-[#A8B0C8]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FFE45C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#FFE45C] shrink-0" aria-hidden="true" />
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="hover:text-[#FAF6EC] transition-colors font-mono"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#FFE45C] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-[#FAF6EC] transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Oversized Wordmark Row */}
          <div className="py-8 sm:py-10 border-b border-[#FAF6EC]/15">
            <div className="font-serif text-[clamp(2rem,6vw,4.75rem)] leading-none tracking-tight text-[#FAF6EC] text-center sm:text-left select-none">
              Expert Tutors Karachi
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A8B0C8]">
            <div>© {new Date().getFullYear()} Expert Tutors Karachi · All Rights Reserved</div>
            <div className="flex items-center gap-4">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FAF6EC] transition-colors"
              >
                WhatsApp
              </a>
              <span aria-hidden="true">·</span>
              <a href="#top" className="hover:text-[#FAF6EC] transition-colors">
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
