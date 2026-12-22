"use client";

import { useEffect, useState } from "react";

const pageHeadings = [
  "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
  "الرَّحْمَٰنِ الرَّحِيمِ",
  "مَالِكِ يَوْمِ الدِّينِ",
  "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
  "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
];

export default function QuranBook() {
  const [turns, setTurns] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setTurns((value) => value + 1);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(next, 3400);
    return () => window.clearInterval(timer);
  }, [paused]);

  const heading = pageHeadings[turns % pageHeadings.length];

  return (
    <div
      className="quran-opening"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="quran-glow" />
      <button type="button" className="quran-book-button" onClick={next} aria-label="Turn to the next Quran page" title="Turn the page">
        <span className="quran-book">
          <span className="quran-cover quran-cover-left">
            <span className="quran-cover-emblem">۞</span>
            <span className="quran-cover-title" lang="ar" dir="rtl">الْقُرْآنُ الْكَرِيمُ</span>
            <span className="quran-cover-subtitle">AL QURAN</span>
          </span>
          <span className="quran-cover quran-cover-right">
            <span className="quran-cover-emblem">۞</span>
            <span className="quran-cover-title" lang="ar" dir="rtl">الْقُرْآنُ الْكَرِيمُ</span>
            <span className="quran-cover-subtitle">AL QURAN</span>
          </span>
          <span className="quran-pages quran-pages-left">
            <span className="quran-bismillah" lang="ar" dir="rtl">{pageHeadings[(turns + pageHeadings.length - 1) % pageHeadings.length]}</span>
            <i/><i/><i/><i/><i/>
          </span>
          <span className="quran-pages quran-pages-right">
            <span className="quran-bismillah" lang="ar" dir="rtl">{heading}</span>
            <i/><i/><i/><i/><i/>
          </span>
          <span key={turns} className="quran-page-turn"><span lang="ar" dir="rtl">۞</span></span>
          <span className="quran-spine" />
        </span>
      </button>
      <div className="quran-stand"><i/><b/><em/></div>
      <span className="quran-hint">A LIVING QURAN EXPERIENCE · TAP TO TURN</span>
    </div>
  );
}
