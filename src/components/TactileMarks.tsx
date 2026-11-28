import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

export function BrandLogo({ onDark = false }: { onDark?: boolean }) {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D55D1] rounded-md"
    >
      <span
        className={`relative inline-flex items-center justify-center w-8 h-8 rounded-lg border-2 transition-transform duration-150 group-hover:-rotate-3 ${
          onDark
            ? 'bg-[#FFE45C] border-[#FAF6EC] text-[#17213F]'
            : 'bg-[#FFE45C] border-[#17213F] text-[#17213F] shadow-[0_2px_0_0_#17213F]'
        }`}
        aria-hidden="true"
      >
        <BookOpen className="w-4 h-4 stroke-[2.2]" />
      </span>
      <span
        className={`font-serif text-lg sm:text-xl tracking-tight ${
          onDark ? 'text-[#FAF6EC]' : 'text-[#17213F]'
        }`}
      >
        Expert Tutors Karachi
      </span>
    </a>
  );
}

export function HighlighterSpan({
  children,
  color = '#FFE45C',
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span className="relative inline-block px-1.5 -mx-1">
      <span
        className="absolute inset-x-0 bottom-1 top-2 -rotate-[0.6deg] rounded-sm -z-0"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}

export function RedPenCircle({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block px-1">
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 180 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 w-[calc(100%+16px)] h-[calc(100%+12px)] z-0"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M12 38C10 17 48 6 95 7C142 8 172 20 170 38C168 55 129 63 85 61C41 59 16 49 18 32"
          stroke="#C43A28"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function TapedPolaroid({
  src,
  alt,
  caption,
  rotation = '-rotate-2',
  aspectClass = 'aspect-[4/3]',
}: {
  src: string;
  alt: string;
  caption: string;
  rotation?: string;
  aspectClass?: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative bg-white p-3 pb-5 rounded-xl border-2 border-[#17213F] shadow-polaroid transition-transform duration-200 hover:rotate-0 ${rotation}`}
    >
      {/* Translucent masking tape strip */}
      <div
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#FFF3B0]/90 border border-[#E4DFD2] rotate-1 shadow-xs z-20"
        aria-hidden="true"
      />
      <div className={`w-full ${aspectClass} overflow-hidden rounded-lg bg-[#E3E8F4] border border-[#E4DFD2]`}>
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FAF6EC] to-[#D6E4FF] text-[#17213F]">
            <BookOpen className="w-8 h-8 mb-2 text-[#2D55D1]" />
            <span className="font-serif text-base">{caption}</span>
          </div>
        )}
      </div>
      <p className="mt-3 text-center font-hand text-2xl leading-none text-[#17213F] font-bold">
        {caption}
      </p>
    </div>
  );
}
