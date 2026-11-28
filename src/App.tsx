/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroAndFinder } from './components/HeroAndFinder';
import { SyllabusAndProcess } from './components/SyllabusAndProcess';
import { TeamsReviewsAndPackages } from './components/TeamsReviewsAndPackages';
import {
  BookingPrefill,
  FaqInquiryAndFooter,
} from './components/FaqInquiryAndFooter';
import { AiTutorChatbot } from './components/AiTutorChatbot';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});

  const scrollToDemoForm = (selection: {
    level?: string;
    subject?: string;
    mode?: 'home' | 'online';
  } = {}) => {
    setBookingPrefill({
      ...selection,
      timestamp: Date.now(),
    });

    const el = document.getElementById('book-demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6EC] text-[#17213F]">
      <Header onBookDemo={() => scrollToDemoForm({})} />
      <main>
        <HeroAndFinder onSelectForBooking={scrollToDemoForm} />
        <SyllabusAndProcess onSelectForBooking={scrollToDemoForm} />
        <TeamsReviewsAndPackages onSelectForBooking={scrollToDemoForm} />
        <FaqInquiryAndFooter prefill={bookingPrefill} />
      </main>

      <AiTutorChatbot
        onBookDemo={() => scrollToDemoForm({})}
        context={{
          level: bookingPrefill.level,
          subject: bookingPrefill.subject,
          mode: bookingPrefill.mode,
        }}
      />
    </div>
  );
}
