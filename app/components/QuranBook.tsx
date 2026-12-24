"use client";

import { useEffect, useRef, useState } from "react";

const fatiha = [
  "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
  "الرَّحْمَٰنِ الرَّحِيمِ",
  "مَالِكِ يَوْمِ الدِّينِ",
  "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
  "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
  "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
];

export default function QuranBook() {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const book = useRef<HTMLDivElement>(null);

  const next = () => setPage((value) => (value + 1) % fatiha.length);

  useEffect(() => {
    const element = book.current;
    if (!element || paused) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let timer: number | undefined;
    const update = () => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
      // Keep the existing automatic recitation display, but allow ample reading time.
      if (inView && !document.hidden && !preference.matches) {
        timer = window.setInterval(() => setPage((value) => (value + 1) % fatiha.length), 12000);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    }, { threshold: 0.4 });
    observer.observe(element);
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      if (timer !== undefined) window.clearInterval(timer);
      observer.disconnect();
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [paused]);

  return (
    <div className="quran-opening" ref={book} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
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
          <span className="quran-pages quran-pages-left quran-page-title-only">
            <span className="quran-page-ornament" lang="ar" dir="rtl">۞</span>
            <span className="quran-page-surah-title" lang="ar" dir="rtl">سُورَةُ الْفَاتِحَةِ</span>
            <span className="quran-page-subtitle">AL-FĀTIḤAH</span>
            <span className="quran-page-ornament" lang="ar" dir="rtl">۞</span>
          </span>
          <span className="quran-pages quran-pages-right quran-one-page-text">
            <span key={page} className="quran-surah quran-single-ayah" lang="ar" dir="rtl">
              <span className="quran-ayah">{fatiha[page]}<span className="quran-ayah-number"> ۝{page + 1}</span></span>
            </span>
            <span className="quran-page-count">{page + 1} / 7</span>
          </span>
          <span key={page} className="quran-page-turn"><span lang="ar" dir="rtl">۞</span></span>
          <span className="quran-spine" />
        </span>
      </button>
      <div className="quran-stand"><i/><b/><em/></div>
      <span className="quran-hint">SŪRAT AL-FĀTIḤAH · 7 PAGES · TAP TO TURN</span>
    </div>
  );
}
