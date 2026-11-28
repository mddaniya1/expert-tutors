import React, { useState } from 'react';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import {
  KARACHI_AREAS,
  PARENT_REVIEWS,
  SPECIALIST_TRACKS,
  TUITION_PACKAGES,
} from '../data/tutoringData';

interface TeamsReviewsAndPackagesProps {
  onSelectForBooking: (selection: {
    level?: string;
    subject?: string;
    mode?: 'home' | 'online';
  }) => void;
}

function SpecialistImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#FAF6EC] to-[#D6E4FF] flex items-center justify-center p-4 text-center text-xs font-mono text-[#17213F]">
        {alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function TeamsReviewsAndPackages({
  onSelectForBooking,
}: TeamsReviewsAndPackagesProps) {
  return (
    <>
      {/* SECTION 9: SUBJECT SPECIALIST TEAMS */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E4DFD2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="font-mono text-xs uppercase tracking-wider text-[#2D55D1] mb-2">
              Subject specialists
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#17213F] text-balance">
              Dedicated specialists matched to your level.
            </h2>
            <p className="mt-3 text-base text-[#4A5372]">
              Every tutor is selected for qualification, teaching clarity, and syllabus
              experience across Cambridge, Edexcel, Matric, Intermediate, and University tracks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPECIALIST_TRACKS.map((track) => (
              <div
                key={track.title}
                className="group bg-[#FAF6EC] border-2 border-[#17213F] rounded-2xl overflow-hidden shadow-ink-sm flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden border-b-2 border-[#17213F] bg-[#E3E8F4]">
                    <SpecialistImage src={track.image} alt={track.imageAlt} />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#2D55D1]">
                      {track.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-[#17213F] leading-snug">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4A5372] leading-relaxed">
                      {track.subjects}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2 border-t border-[#E4DFD2] flex items-center justify-between text-xs font-mono text-[#17213F]">
                  <span>{track.availability}</span>
                  <button
                    type="button"
                    onClick={() => onSelectForBooking({ subject: track.title })}
                    className="text-[#2D55D1] font-semibold hover:underline cursor-pointer"
                  >
                    Match →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: PARENT VOICES FROM KARACHI */}
      <section className="py-16 sm:py-24 bg-[#FAF6EC] border-b border-[#E4DFD2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="font-mono text-xs uppercase tracking-wider text-[#2D55D1] mb-2">
              Karachi parent feedback
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#17213F] text-balance">
              Stronger concepts. Calmer exam preparation.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARENT_REVIEWS.map((review) => (
              <article
                key={review.author}
                className="bg-white border-2 border-[#17213F] rounded-2xl p-6 shadow-ink-sm flex flex-col justify-between"
              >
                <div>
                  <span
                    className="inline-block px-2.5 py-1 rounded-md border border-[#17213F] font-mono text-xs font-medium text-[#17213F]"
                    style={{ backgroundColor: review.badgeColor }}
                  >
                    {review.tag}
                  </span>
                  <blockquote className="mt-4 text-[15px] text-[#17213F] leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#E4DFD2]">
                  <div className="font-semibold text-sm text-[#17213F]">
                    {review.author}
                  </div>
                  <div className="text-xs font-mono text-[#4A5372] mt-0.5">
                    {review.location}
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: TUITION OPTIONS (HOME, ONLINE, EXAM PREP) */}
      <section
        id="tuition-options"
        className="py-16 sm:py-24 bg-white border-b border-[#E4DFD2]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
            <p className="font-mono text-xs uppercase tracking-wider text-[#2D55D1] mb-2">
              Tuition options
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#17213F] text-balance">
              Flexible packages. Start with a free demo.
            </h2>
            <p className="mt-3 text-base text-[#4A5372]">
              Competitively priced home and online tuition packages tailored to your
              subject, academic level, and weekly hours. No fees until you are satisfied.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {TUITION_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative rounded-2xl border-2 border-[#17213F] p-6 sm:p-8 flex flex-col justify-between ${
                  pkg.highlighted
                    ? 'bg-[#FFF3B0] shadow-ink-md'
                    : 'bg-[#FAF6EC] shadow-ink-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#4A5372]">
                      {pkg.badge}
                    </span>
                    {pkg.highlighted && (
                      <span className="font-hand text-lg font-bold text-[#C43A28] -rotate-2">
                        Zoom + Whiteboard
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-serif text-2xl text-[#17213F]">
                    {pkg.name}
                  </h3>

                  <div className="mt-4 pb-4 border-b border-[#17213F]/15">
                    <div className="font-serif text-3xl text-[#17213F]">
                      {pkg.headline}
                    </div>
                    <div className="text-xs font-mono text-[#4A5372] mt-1">
                      {pkg.sublabel}
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-[#17213F] leading-relaxed">
                    {pkg.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#17213F]"
                      >
                        <Check
                          className="w-4 h-4 text-[#2D55D1] shrink-0 mt-0.5 stroke-[2.5]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectForBooking({
                        mode: pkg.id === 'online' ? 'online' : 'home',
                      })
                    }
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl border-2 border-[#17213F] transition-all cursor-pointer ${
                      pkg.highlighted
                        ? 'bg-[#17213F] text-[#FAF6EC] hover:bg-[#1C2647]'
                        : 'bg-white text-[#17213F] hover:bg-[#FFE45C]'
                    }`}
                  >
                    <span>{pkg.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: KARACHI COVERAGE & STUDY NOTES */}
      <section className="py-16 sm:py-24 bg-[#FAF6EC] border-b border-[#E4DFD2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#2D55D1] mb-2">
                Areas we cover
              </p>
              <h2 className="font-serif text-3xl sm:text-[38px] leading-[1.12] tracking-[-0.02em] text-[#17213F] text-balance">
                Home tutors near you across Karachi.
              </h2>
              <p className="mt-3 text-base text-[#4A5372] leading-relaxed">
                No matter which neighborhood you live in, we connect you with vetted
                male and female home tutors nearby—or set up live online tuition anywhere.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {KARACHI_AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => onSelectForBooking({ mode: 'home' })}
                  className="bg-white border border-[#E4DFD2] hover:border-[#17213F] rounded-xl px-4 py-3.5 text-left transition-all flex items-center gap-2.5 group cursor-pointer"
                >
                  <MapPin
                    className="w-4 h-4 text-[#C43A28] shrink-0 group-hover:scale-110 transition-transform"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-[#17213F]">{area}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
