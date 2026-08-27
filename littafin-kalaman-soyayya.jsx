import React, { useState, useMemo } from "react";
import { Heart, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const CATEGORIES = [
  {
    id: "gaisuwa",
    name: "Gaisuwa",
    sub: "Greetings of the heart",
    phrases: [
      { ha: "Sannu, kyakkyawar zuciyata.", en: "Hello, my beautiful heart." },
      { ha: "Barka da safiya, ƙaunatacciyata.", en: "Good morning, my beloved." },
      { ha: "Yaya kike/kake, mai son raina?", en: "How are you, love of my life?" },
      { ha: "Barka da yamma, hasken idona.", en: "Good evening, light of my eyes." },
    ],
  },
  {
    id: "yabo",
    name: "Yabo",
    sub: "Words of praise",
    phrases: [
      { ha: "Kina/Kana da kyau sosai.", en: "You are very beautiful/handsome." },
      { ha: "Babu wanda ya kai ki/ka kyau a idona.", en: "No one is more beautiful to me than you." },
      { ha: "Murmushinki/Murmushinka ya fi rana haske.", en: "Your smile is brighter than the sun." },
      { ha: "Kina/Kana da hikima da kyau tare.", en: "You have both wisdom and beauty." },
    ],
  },
  {
    id: "kauna",
    name: "Ƙauna",
    sub: "Declarations of love",
    phrases: [
      { ha: "Ina son ki/ka da zuciya ɗaya.", en: "I love you with one heart." },
      { ha: "Kai/Ke kaɗai nake so.", en: "You are the only one I love." },
      { ha: "Zuciyata na tare da ke/kai koyaushe.", en: "My heart is always with you." },
      { ha: "Ke/Kai ce rai na.", en: "You are my soul/life." },
      { ha: "Ba zan iya rayuwa ba tare da ke/kai ba.", en: "I cannot live without you." },
    ],
  },
  {
    id: "rabuwa",
    name: "Rabuwa",
    sub: "Missing you",
    phrases: [
      { ha: "Na yi maraba, amma zuciyata na nema ka/ki.", en: "I welcome the day, but my heart searches for you." },
      { ha: "Kowace rana ba tare da ke/kai ba tana da wuya.", en: "Every day without you is hard." },
      { ha: "Kina/Kana cikin dukkan tunanina.", en: "You are in all my thoughts." },
      { ha: "Rabuwa da kai/ke ya fi kome wuya.", en: "Being apart from you is harder than anything." },
    ],
  },
  {
    id: "aure",
    name: "Aure",
    sub: "Promises & proposals",
    phrases: [
      { ha: "Ina son in yi rayuwata tare da ke/kai.", en: "I want to spend my life with you." },
      { ha: "Za ki/ka aure ni?", en: "Will you marry me?" },
      { ha: "Kai/Ke ne makomata.", en: "You are my future." },
      { ha: "Tare, za mu gina gida mai ƙauna.", en: "Together, we will build a home full of love." },
    ],
  },
];

const INDIGO = "#1B2A5E";
const GOLD = "#C89B3C";
const RUST = "#B5502F";
const CREAM = "#F6EEDD";

export default function LittafinKalamanSoyayya() {
  const [catIndex, setCatIndex] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const category = CATEGORIES[catIndex];
  const phrase = category.phrases[phraseIndex];
  const key = `${category.id}-${phraseIndex}`;
  const isFavorite = favorites.includes(key);

  const goNext = () => {
    setFlipped(false);
    setPhraseIndex((p) => (p + 1) % category.phrases.length);
  };
  const goPrev = () => {
    setFlipped(false);
    setPhraseIndex((p) => (p - 1 + category.phrases.length) % category.phrases.length);
  };
  const selectCategory = (i) => {
    setCatIndex(i);
    setPhraseIndex(0);
    setFlipped(false);
  };
  const toggleFavorite = () => {
    setFavorites((f) => (f.includes(key) ? f.filter((k) => k !== key) : [...f, key]));
  };

  const progress = useMemo(
    () => `${phraseIndex + 1} / ${category.phrases.length}`,
    [phraseIndex, category]
  );

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center px-4 py-8"
      style={{
        background: `radial-gradient(circle at 50% 0%, ${INDIGO} 0%, #0F1B42 55%, #0A1330 100%)`,
        fontFamily: "'Iowan Old Style', 'Georgia', serif",
      }}
    >
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.4s ease both; }
        .adire-border {
          border: 1px solid rgba(200,155,60,0.35);
          background-image:
            radial-gradient(circle at 8px 8px, rgba(200,155,60,0.25) 1.5px, transparent 1.6px);
          background-size: 16px 16px;
        }
        .card-face {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .card-flip {
          transition: transform 0.55s cubic-bezier(0.4, 0.2, 0.2, 1);
          transform-style: preserve-3d;
        }
        @media (prefers-reduced-motion: reduce) {
          .card-flip { transition: none; }
          .fade-up { animation: none; }
        }
      `}</style>

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6 fade-up">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span style={{ color: GOLD }} className="text-xs tracking-[0.3em] uppercase">
              Kano · Zazzau · Katsina
            </span>
          </div>
          <h1
            className="text-4xl mb-1"
            style={{ color: CREAM, fontWeight: 600, letterSpacing: "0.01em" }}
          >
            Littafin Kalaman Soyayya
          </h1>
          <p className="text-sm" style={{ color: "rgba(246,238,221,0.65)" }}>
            The Book of Love Words
          </p>
        </div>

        {/* Category selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-6 fade-up">
          {CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              onClick={() => selectCategory(i)}
              className="px-3 py-1.5 rounded-full text-sm transition-all"
              style={{
                background: i === catIndex ? GOLD : "rgba(255,255,255,0.06)",
                color: i === catIndex ? INDIGO : CREAM,
                fontWeight: i === catIndex ? 700 : 400,
                border: `1px solid ${i === catIndex ? GOLD : "rgba(200,155,60,0.3)"}`,
              }}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Card */}
        <div className="fade-up" style={{ perspective: "1200px" }}>
          <div
            onClick={() => setFlipped((f) => !f)}
            className="card-flip relative cursor-pointer"
            style={{
              transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              minHeight: "260px",
            }}
          >
            {/* Front: Hausa */}
            <div
              className="card-face adire-border absolute inset-0 rounded-2xl p-8 flex flex-col justify-between"
              style={{ background: `linear-gradient(160deg, ${RUST}dd, ${INDIGO}ee)` }}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs uppercase tracking-widest" style={{ color: GOLD }}>
                  {category.sub}
                </span>
                <Sparkles size={16} color={GOLD} />
              </div>
              <p
                className="text-2xl leading-snug text-center px-2"
                style={{ color: CREAM, fontWeight: 600 }}
              >
                {phrase.ha}
              </p>
              <p className="text-center text-xs" style={{ color: "rgba(246,238,221,0.55)" }}>
                Tap to reveal meaning
              </p>
            </div>

            {/* Back: English */}
            <div
              className="card-face adire-border absolute inset-0 rounded-2xl p-8 flex flex-col justify-between"
              style={{
                background: `linear-gradient(160deg, ${INDIGO}ee, ${RUST}cc)`,
                transform: "rotateY(180deg)",
              }}
            >
              <span className="text-xs uppercase tracking-widest" style={{ color: GOLD }}>
                English
              </span>
              <p
                className="text-xl leading-snug text-center px-2 italic"
                style={{ color: CREAM }}
              >
                "{phrase.en}"
              </p>
              <p className="text-center text-xs" style={{ color: "rgba(246,238,221,0.55)" }}>
                Tap to see Hausa again
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-6 fade-up">
          <button
            onClick={goPrev}
            className="p-3 rounded-full transition-colors"
            style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${GOLD}55` }}
            aria-label="Previous phrase"
          >
            <ChevronLeft color={CREAM} size={20} />
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs" style={{ color: "rgba(246,238,221,0.6)" }}>
              {progress}
            </span>
            <button
              onClick={toggleFavorite}
              className="p-2 rounded-full transition-transform active:scale-90"
              aria-label="Toggle favorite"
            >
              <Heart
                size={22}
                color={GOLD}
                fill={isFavorite ? GOLD : "none"}
              />
            </button>
          </div>

          <button
            onClick={goNext}
            className="p-3 rounded-full transition-colors"
            style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${GOLD}55` }}
            aria-label="Next phrase"
          >
            <ChevronRight color={CREAM} size={20} />
          </button>
        </div>

        {favorites.length > 0 && (
          <div className="mt-8 fade-up">
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: GOLD }}>
              Waɗanda kuka Ajiye ({favorites.length})
            </p>
            <div className="space-y-2">
              {favorites.map((k) => {
                const [cid, pidx] = k.split("-");
                const cat = CATEGORIES.find((c) => c.id === cid);
                const p = cat.phrases[Number(pidx)];
                return (
                  <div
                    key={k}
                    className="rounded-lg px-3 py-2 text-sm"
                    style={{ background: "rgba(255,255,255,0.05)", color: CREAM }}
                  >
                    {p.ha}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
