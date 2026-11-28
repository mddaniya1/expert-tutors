import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import {
  ACADEMIC_LEVELS,
  ALL_SUBJECTS_LIST,
  KARACHI_AREAS,
  SUBJECT_OPTIONS,
  TUITION_MODES,
} from '../data/tutoringData';
import { HighlighterSpan, TapedPolaroid } from './TactileMarks';

interface HeroAndFinderProps {
  onSelectForBooking: (selection: {
    level: string;
    subject: string;
    mode: 'home' | 'online';
  }) => void;
}

export function HeroAndFinder({ onSelectForBooking }: HeroAndFinderProps) {
  const [selectedLevelId, setSelectedLevelId] = useState<string>('o-level');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('maths');
  const [selectedMode, setSelectedMode] = useState<'home' | 'online'>('home');

  const selectedLevel =
    ACADEMIC_LEVELS.find((l) => l.id === selectedLevelId) ?? ACADEMIC_LEVELS[0];
  const selectedSubject =
    SUBJECT_OPTIONS.find((s) => s.id === selectedSubjectId) ?? SUBJECT_OPTIONS[0];
  const selectedModeObj =
    TUITION_MODES.find((m) => m.id === selectedMode) ?? TUITION_MODES[0];

  const handleApplyFinder = () => {
    onSelectForBooking({
      level: selectedLevel.shortLabel,
      subject: selectedSubject.name,
      mode: selectedMode,
    });
  };

  return (
    <>
      {/* SECTION 1: HERO / INTRODUCTION (Ruled Exercise-Book Paper) */}
      <section className="paper-ruled border-b border-[#E4DFD2] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-mono text-[#4A5372]">
                <span className="font-medium text-[#17213F]">Karachi &amp; Online</span>
                <span aria-hidden="true">·</span>
                <span>O Level, A Level, IGCSE, Matric &amp; Inter</span>
              </div>

              <h1 className="font-serif text-[40px] sm:text-[54px] lg:text-[62px] leading-[1.06] tracking-[-0.025em] text-[#17213F] text-balance">
                Home tuition that{' '}
                <HighlighterSpan color="#FFE45C">finally makes sense.</HighlighterSpan>
              </h1>

              <p className="text-base sm:text-lg leading-[1.65] text-[#4A5372] max-w-xl">
                One-to-one male and female home tutors across Karachi, plus structured
                online classes for Cambridge O/A Level, IGCSE, Matric, Intermediate,
                and University students. Start with a free demo class.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={handleApplyFinder}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold text-[#FAF6EC] bg-[#17213F] border-2 border-[#17213F] rounded-xl shadow-[0_3px_0_0_#2D55D1] hover:bg-[#1C2647] active:translate-y-[1px] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1]"
                >
                  Book a free demo
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#finder"
                  className="inline-flex items-center justify-center px-5 py-3.5 text-[15px] font-semibold text-[#17213F] bg-white border-2 border-[#17213F] rounded-xl shadow-ink-sm hover:bg-[#FFF3B0] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1]"
                >
                  Find your subject
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-mono text-[#4A5372]">
                <span>Free demo class</span>
                <span aria-hidden="true">·</span>
                <span>Reply within 2 hours</span>
                <span aria-hidden="true">·</span>
                <span>No fees until you are happy</span>
              </div>
            </motion.div>

            {/* Right Visual Collage (Polaroid + Sticky Notes + Flashcard) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative"
            >
              <div className="relative max-w-[500px] mx-auto pt-4 pb-8 px-2 sm:px-6">
                {/* Floating Yellow Sticky Note (Top Left) */}
                <div className="hidden sm:block absolute -top-2 -left-2 z-30 w-44 bg-[#FFF3B0] border-2 border-[#17213F] rounded-lg p-3 shadow-ink-sm -rotate-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#4A5372]">
                    Syllabi covered
                  </p>
                  <p className="font-hand text-xl font-bold leading-tight text-[#17213F] mt-0.5">
                    Cambridge O &amp; A Level, Edexcel &amp; Matric
                  </p>
                </div>

                {/* Main Taped Polaroid Frame */}
                <TapedPolaroid
                  src="/src/assets/images/hero_home_tutoring_1795859743913.jpg"
                  alt="One-to-one home tutoring session with textbooks and notebooks"
                  caption="Personalized 1-to-1 Home & Online Tuition"
                  rotation="rotate-1"
                />

                {/* Floating Coral Note (Top Right) */}
                <div className="hidden sm:block absolute top-10 -right-3 z-30 bg-[#F3B6AE] border-2 border-[#17213F] rounded-lg px-3.5 py-2.5 shadow-ink-sm rotate-3">
                  <p className="font-hand text-lg font-bold text-[#17213F] leading-none">
                    Free demo first!
                  </p>
                </div>

                {/* Floating Flashcard Note (Bottom Overlapping) */}
                <div className="relative sm:absolute sm:-bottom-2 sm:left-4 z-30 mt-4 sm:mt-0 max-w-sm bg-white border-2 border-[#17213F] rounded-xl p-3.5 shadow-ink-md -rotate-1">
                  <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#E4DFD2]">
                    <span className="font-mono text-[11px] font-medium text-[#2D55D1]">
                      KARACHI COVERAGE
                    </span>
                    <span className="font-mono text-[11px] text-[#C43A28]">
                      Reply in 2 hrs
                    </span>
                  </div>
                  <p className="mt-2 text-xs sm:text-[13px] text-[#17213F] leading-snug">
                    Subject specialists available across{' '}
                    <span className="font-semibold">
                      DHA, Clifton, Gulshan-e-Iqbal, PECHS &amp; North Nazimabad
                    </span>
                    .
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: KARACHI SERVICE AREAS TICKER */}
      <div
        id="areas"
        className="bg-[#FAF6EC] border-b border-[#E4DFD2] py-4 overflow-hidden"
        aria-label="Karachi neighborhoods covered"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-2 flex items-center justify-between">
          <p className="text-xs font-mono text-[#4A5372] uppercase tracking-wider">
            Home tutors available across Karachi
          </p>
          <span className="hidden sm:inline text-xs font-mono text-[#4A5372]">
            Plus live online tuition anywhere
          </span>
        </div>
        <div className="relative flex overflow-hidden">
          <div className="animate-ticker flex items-center gap-8 py-1">
            {[...KARACHI_AREAS, ...KARACHI_AREAS].map((area, idx) => (
              <div
                key={`${area}-${idx}`}
                className="inline-flex items-center gap-2.5 text-sm sm:text-base font-serif text-[#17213F] whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C43A28] shrink-0" aria-hidden="true" />
                <span>{area}</span>
                <span className="text-[#E4DFD2] ml-4" aria-hidden="true">
                  /
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 3: INTERACTIVE CLASS & TUTOR FINDER */}
      <section id="finder" className="py-16 sm:py-24 bg-[#FAF6EC] border-b border-[#E4DFD2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
            <p className="font-mono text-xs uppercase tracking-wider text-[#2D55D1] mb-2">
              Find your tutor
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#17213F] text-balance">
              The right tutor, in about ten seconds.
            </h2>
            <p className="mt-3 text-base text-[#4A5372]">
              Pick an academic level, subject, and format. Clicking the button pre-fills
              your free demo request below.
            </p>
            <div className="mt-1 inline-flex items-center gap-1 font-hand text-2xl font-bold text-[#C43A28]">
              <span>try it</span>
              <span aria-hidden="true">↓</span>
            </div>
          </div>

          {/* Interactive Flashcard Finder Box */}
          <div className="max-w-4xl mx-auto bg-white border-2 border-[#17213F] rounded-2xl shadow-ink-md p-5 sm:p-8">
            <div className="space-y-6">
              {/* Step 1: Academic Level */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#4A5372] mb-2.5">
                  1. Academic Level
                </p>
                <div className="flex flex-wrap gap-2">
                  {ACADEMIC_LEVELS.map((lvl) => {
                    const active = lvl.id === selectedLevelId;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setSelectedLevelId(lvl.id)}
                        className={`px-3.5 py-2 rounded-xl text-sm font-medium border-2 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1] ${
                          active
                            ? 'bg-[#17213F] text-[#FAF6EC] border-[#17213F] shadow-[0_2px_0_0_#2D55D1]'
                            : 'bg-[#FAF6EC] text-[#17213F] border-[#E4DFD2] hover:border-[#17213F]'
                        }`}
                      >
                        {lvl.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Subject Track */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#4A5372] mb-2.5">
                  2. Subject Focus
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SUBJECT_OPTIONS.map((subj) => {
                    const active = subj.id === selectedSubjectId;
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => setSelectedSubjectId(subj.id)}
                        className={`text-left px-4 py-3 rounded-xl border-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1] ${
                          active
                            ? 'bg-[#FFF3B0] text-[#17213F] border-[#17213F] shadow-ink-sm'
                            : 'bg-[#FAF6EC] text-[#17213F] border-[#E4DFD2] hover:border-[#17213F]'
                        }`}
                      >
                        <div className="font-semibold text-sm">{subj.name}</div>
                        <div className="text-xs text-[#4A5372] mt-0.5 line-clamp-1">
                          {subj.shortDesc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Tuition Mode */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#4A5372] mb-2.5">
                  3. Tuition Format
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TUITION_MODES.map((mode) => {
                    const active = mode.id === selectedMode;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setSelectedMode(mode.id)}
                        className={`text-left px-4 py-3 rounded-xl border-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1] ${
                          active
                            ? 'bg-[#D6E4FF] text-[#17213F] border-[#17213F] shadow-ink-sm'
                            : 'bg-[#FAF6EC] text-[#17213F] border-[#E4DFD2] hover:border-[#17213F]'
                        }`}
                      >
                        <div className="font-semibold text-sm">{mode.label}</div>
                        <div className="text-xs text-[#4A5372] mt-0.5">{mode.detail}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Result Bar */}
              <div className="pt-5 border-t-2 border-dashed border-[#E4DFD2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#17213F]">
                    <span>{selectedSubject.name}</span>
                    <span aria-hidden="true" className="text-[#4A5372]">
                      ·
                    </span>
                    <span>{selectedLevel.shortLabel}</span>
                    <span aria-hidden="true" className="text-[#4A5372]">
                      ·
                    </span>
                    <span className="text-[#2D55D1]">{selectedModeObj.shortLabel}</span>
                  </div>
                  <p className="text-xs font-mono text-[#4A5372] mt-1">
                    Free demo class included · Male &amp; female tutors available · No fees until you are happy
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleApplyFinder}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#17213F] bg-[#FFE45C] border-2 border-[#17213F] rounded-xl shadow-ink-sm hover:bg-[#FFF3B0] active:translate-y-[1px] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1]"
                >
                  Request free demo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Compact Subject & Format Reference Grid (Matches Flashcard's quick table under Finder) */}
          <div className="max-w-4xl mx-auto mt-10 bg-white border border-[#E4DFD2] rounded-2xl overflow-hidden">
            <div className="grid grid-cols-12 px-5 py-3 bg-[#E3E8F4]/60 border-b border-[#E4DFD2] text-xs font-mono uppercase tracking-wider text-[#4A5372]">
              <div className="col-span-5 sm:col-span-4">Subject</div>
              <div className="col-span-4 sm:col-span-5">Academic Levels</div>
              <div className="col-span-3 text-right">Format</div>
            </div>
            <div className="divide-y divide-[#E4DFD2]">
              {ALL_SUBJECTS_LIST.slice(0, 8).map((row) => (
                <div
                  key={row.name}
                  className="grid grid-cols-12 px-5 py-3 items-center text-sm hover:bg-[#FAF6EC] transition-colors"
                >
                  <div className="col-span-5 sm:col-span-4 font-semibold text-[#17213F]">
                    {row.name}
                  </div>
                  <div className="col-span-4 sm:col-span-5 text-xs sm:text-sm text-[#4A5372]">
                    {row.levels}
                  </div>
                  <div className="col-span-3 text-right text-xs font-mono text-[#2D55D1]">
                    {row.formats}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Cell Key Commitments Bar */}
          <div className="max-w-4xl mx-auto mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Free demo class', sub: 'Try a 1-to-1 session first' },
              { title: 'Reply in 2 hours', sub: 'Fast consultation by phone or WhatsApp' },
              { title: 'Home or online', sub: 'Karachi home visits or live Zoom' },
              { title: 'No upfront lock-in', sub: 'No fees until you are happy' },
            ].map((cell) => (
              <div
                key={cell.title}
                className="bg-[#FAF6EC] border border-[#E4DFD2] rounded-xl p-4 flex items-start gap-2.5"
              >
                <Check
                  className="w-4 h-4 text-[#2D55D1] shrink-0 mt-0.5 stroke-[2.5]"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-sm font-semibold text-[#17213F]">{cell.title}</div>
                  <div className="text-xs text-[#4A5372] mt-0.5">{cell.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
