import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ALL_SUBJECTS_LIST,
  HOW_IT_WORKS_STEPS,
  SUBJECT_OPTIONS,
  WHY_CHOOSE_ITEMS,
} from '../data/tutoringData';
import { RedPenCircle, TapedPolaroid } from './TactileMarks';

interface SyllabusAndProcessProps {
  onSelectForBooking: (selection: {
    level?: string;
    subject?: string;
    mode?: 'home' | 'online';
  }) => void;
}

export function SyllabusAndProcess({ onSelectForBooking }: SyllabusAndProcessProps) {
  return (
    <>
      {/* SECTION 4: WHY FAMILIES CHOOSE US */}
      <section className="py-16 sm:py-24 bg-[#FAF6EC] border-b border-[#E4DFD2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Intro + Polaroid */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#2D55D1] mb-2">
                  Why families choose us
                </p>
                <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#17213F] text-balance">
                  A tutor who <RedPenCircle>knows</RedPenCircle> your syllabus.
                </h2>
                <p className="mt-4 text-base text-[#4A5372] leading-relaxed">
                  A crowded classroom moves at the speed of thirty. Personalized one-to-one
                  tuition moves at the pace of one student—strengthening core concepts,
                  building confidence, and keeping parents informed.
                </p>
              </div>

              <div className="max-w-sm pt-2">
                <TapedPolaroid
                  src="/src/assets/images/study_desk_notebook_1795859746889.jpg"
                  alt="Study notebook with geometry sketches, flashcards, and yellow highlighter"
                  caption="Concept clarity + past papers"
                  rotation="-rotate-2"
                />
              </div>
            </div>

            {/* Right 2x2 Editorial Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.num}
                  className="bg-white border-2 border-[#17213F] rounded-2xl p-6 shadow-ink-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs text-[#C43A28] font-medium">
                      {item.num}
                    </span>
                    <h3 className="mt-2 font-serif text-xl text-[#17213F] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4A5372] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SUBJECTS WE TEACH */}
      <section id="subjects" className="py-16 sm:py-24 bg-white border-b border-[#E4DFD2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#2D55D1] mb-2">
                Subjects we teach
              </p>
              <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#17213F] text-balance">
                Every subject, one tutor away.
              </h2>
              <p className="mt-3 text-base text-[#4A5372]">
                Home tuition across Karachi and live online tuition for Cambridge O Level,
                A Level, IGCSE, GCSE, Edexcel, Matric, Intermediate, and University courses.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectForBooking({})}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#17213F] underline underline-offset-4 decoration-2 decoration-[#2D55D1] hover:text-[#2D55D1] cursor-pointer whitespace-nowrap shrink-0"
            >
              Request any subject
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4 Featured Subject Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUBJECT_OPTIONS.map((subj) => (
              <div
                key={subj.id}
                className="bg-[#FAF6EC] border-2 border-[#17213F] rounded-2xl overflow-hidden shadow-ink-sm flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div
                    className="px-5 py-3 border-b-2 border-[#17213F]"
                    style={{ backgroundColor: subj.accentBg }}
                  >
                    <span className="font-mono text-[11px] font-medium text-[#17213F]">
                      {subj.levelsLabel}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl text-[#17213F] leading-snug">
                      {subj.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4A5372] leading-relaxed">
                      {subj.topics}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectForBooking({ subject: subj.name })}
                    className="w-full inline-flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-[#17213F] bg-white border border-[#17213F] rounded-xl hover:bg-[#FFE45C] transition-colors cursor-pointer"
                  >
                    <span>Book demo for this subject</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Full Subject Lineup Footer Strip */}
          <div className="mt-8 bg-[#FAF6EC] border border-[#E4DFD2] rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#4A5372]">
                  Additional Cambridge, Matric &amp; University Subjects
                </p>
                <p className="mt-1.5 text-sm text-[#17213F] leading-relaxed">
                  {ALL_SUBJECTS_LIST.map((s) => s.name).join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectForBooking({ subject: 'Computer Science / Other' })}
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#17213F] bg-white border border-[#17213F] rounded-lg hover:bg-[#FFE45C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ask about a subject →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: DARK NAVY EXAM PREP & FREE DEMO HIGHLIGHT BAND */}
      <section className="py-16 sm:py-24 bg-[#17213F] text-[#FAF6EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Dark Navy Feature Card */}
            <div className="lg:col-span-7 bg-[#1C2647] border border-[#FAF6EC]/20 rounded-2xl p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#FFE45C]">
                  Free demo class · Home &amp; Online
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-[40px] leading-[1.12] tracking-[-0.02em] text-[#FAF6EC] text-balance">
                  Try a class before you make any decision.
                </h2>
                <p className="mt-4 text-base text-[#A8B0C8] leading-relaxed max-w-xl">
                  Whether you are looking for an O Level home tutor in Karachi, an A Level
                  science specialist, or an online tutor for regular support, we arrange a
                  free trial session first—with zero fees until you are happy.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#FAF6EC]/15 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectForBooking({})}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#17213F] bg-[#FFE45C] border-2 border-[#FFE45C] rounded-xl hover:bg-[#FFF3B0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Request free demo
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs text-[#A8B0C8]">
                  Confirmed within a few hours · Reply in 2 hrs
                </span>
              </div>
            </div>

            {/* Right Ruled Cream Exam Flashcard */}
            <div className="lg:col-span-5 paper-ruled border-2 border-[#FAF6EC] rounded-2xl p-6 sm:p-8 text-[#17213F] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D6E4FF]">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#C43A28] font-medium">
                    Cambridge &amp; Edexcel Focus
                  </span>
                  <span className="font-hand text-xl font-bold text-[#2D55D1]">
                    O &amp; A Level
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl sm:text-[28px] leading-snug text-[#17213F]">
                  O Level &amp; A Level Home Tutors in Karachi
                </h3>
                <p className="mt-3 text-sm text-[#4A5372] leading-relaxed">
                  Our qualified tutors follow the latest Cambridge and Edexcel syllabi,
                  focus on concept-based learning, and guide students through structured
                  past paper practice and effective revision strategies.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D6E4FF] flex items-center justify-between">
                <span className="font-mono text-xs text-[#4A5372]">
                  1-to-1 Home &amp; Online
                </span>
                <button
                  type="button"
                  onClick={() => onSelectForBooking({ level: 'O Level' })}
                  className="text-sm font-semibold text-[#2D55D1] hover:underline underline-offset-4 cursor-pointer"
                >
                  Book O/A Level demo →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: HOW IT WORKS (5 REAL STEPS ON RULED PAPER) */}
      <section
        id="how-it-works"
        className="paper-ruled py-16 sm:py-24 border-b border-[#E4DFD2]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#2D55D1] mb-2">
                How to hire a tutor
              </p>
              <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#17213F] text-balance">
                From first call to confident learning.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectForBooking({})}
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#FAF6EC] bg-[#17213F] rounded-xl shadow-[0_3px_0_0_#2D55D1] hover:bg-[#1C2647] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start with a free demo
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border-2 border-[#17213F] rounded-2xl p-5 shadow-ink-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-lg font-medium text-[#17213F] tabular-nums">
                      {item.step}
                    </span>
                    <span className="font-mono text-[11px] text-[#2D55D1] uppercase tracking-wide">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg text-[#17213F] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5372] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: ACADEMY APPROACH SPOTLIGHT (SPLIT SECTION) */}
      <section className="py-16 sm:py-24 bg-[#FAF6EC] border-b border-[#E4DFD2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 max-w-sm mx-auto lg:mx-0 w-full">
              <TapedPolaroid
                src="/src/assets/images/library_tutor_prep_1795859746268.jpg"
                alt="Subject tutor preparing structured lesson notes and textbooks"
                caption="Structured 1-to-1 guidance"
                rotation="rotate-1"
                aspectClass="aspect-[3/4]"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#2D55D1]">
                Personalized one-to-one learning
              </p>
              <h2 className="font-serif text-3xl sm:text-[40px] leading-[1.14] tracking-[-0.02em] text-[#17213F] text-balance">
                Education is an investment, and the right tutor makes all the difference.
              </h2>
              <p className="text-base text-[#4A5372] leading-relaxed">
                At Expert Tutor Karachi Academy, we focus on strengthening foundational
                understanding rather than rushing through chapters. Every student is matched
                with a subject specialist who adapts explanations, exam practice, and pacing
                to their exact school or Cambridge board requirements.
              </p>
              <p className="text-base text-[#4A5372] leading-relaxed">
                Whether your child needs steady weekly support in Mathematics and Science or
                focused past paper guidance for O Level, A Level, IGCSE, Matric, or
                Intermediate exams, regular parental feedback keeps progress transparent.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-[#17213F]">
                <span>Male &amp; Female Home Tutors</span>
                <span aria-hidden="true" className="text-[#4A5372]">
                  ·
                </span>
                <span>Live Online Classes</span>
                <span aria-hidden="true" className="text-[#4A5372]">
                  ·
                </span>
                <span>Full Parental Feedback</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
