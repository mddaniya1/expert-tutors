import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './TactileMarks';
import { CONTACT_INFO } from '../data/tutoringData';

interface HeaderProps {
  onBookDemo: () => void;
}

const NAV_LINKS = [
  { label: 'Subjects', href: '#subjects' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Tuition options', href: '#tuition-options' },
  { label: 'Areas', href: '#areas' },
  { label: 'FAQ', href: '#faq' },
];

export function Header({ onBookDemo }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div id="top" className="relative z-40">
      {/* Top Announcement Strip */}
      <div className="bg-[#17213F] text-[#FAF6EC] px-4 py-2 text-center text-xs sm:text-[13px] font-medium border-b border-[#121A33]">
        <button
          type="button"
          onClick={onBookDemo}
          className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 hover:text-[#FFE45C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
        >
          <span>Free demo class across Karachi</span>
          <span aria-hidden="true" className="text-[#A8B0C8]">
            ·
          </span>
          <span>Reply within 2 hours</span>
          <span aria-hidden="true" className="text-[#A8B0C8]">
            ·
          </span>
          <span className="underline underline-offset-2 text-[#FFE45C]">
            Book your trial →
          </span>
        </button>
      </div>

      {/* Sticky 3-Zone Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#FAF6EC]/92 backdrop-blur-md border-b border-[#E4DFD2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <BrandLogo />

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#4A5372]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#17213F] hover:underline underline-offset-4 decoration-[#2D55D1] decoration-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookDemo}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#17213F] bg-[#FFE45C] border-2 border-[#17213F] rounded-xl shadow-ink-sm hover:bg-[#FFF3B0] active:translate-y-[1px] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1]"
            >
              Book a free demo
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border-2 border-[#17213F] bg-white text-[#17213F] shadow-ink-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E4DFD2] bg-[#FAF6EC] px-4 py-5 space-y-4">
            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-3 rounded-lg text-base font-medium text-[#17213F] hover:bg-[#E3E8F4]/60 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-3 border-t border-[#E4DFD2] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookDemo();
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-[#17213F] bg-[#FFE45C] border-2 border-[#17213F] rounded-xl shadow-ink-sm cursor-pointer"
              >
                Book a free demo
              </button>
              <div className="text-xs font-mono text-[#4A5372] flex flex-wrap items-center justify-between gap-2 px-1">
                <a href={CONTACT_INFO.phoneHref} className="hover:text-[#17213F]">
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <span>{CONTACT_INFO.email}</span>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
