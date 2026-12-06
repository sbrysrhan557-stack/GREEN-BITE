import { useEffect, useState } from 'react';
import { MdEco } from 'react-icons/md';
import { RESTAURANT_CONFIG } from '../../config/restaurant';

export default function SplashScreen({ duration = 2200 }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeDelay = Math.max(400, duration - 400);

    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, fadeDelay);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [duration]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`جاري تحميل ${RESTAURANT_CONFIG.name}`}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#174D35] text-white px-6 transition-all duration-400 ${
        fading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* هالات خفيفة باللون الأخضر الداكن والذهبي */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-72 h-72 rounded-full bg-[#E7C94A]/10 blur-3xl"
      />

      <div className="relative flex flex-col items-center text-center space-y-4 animate-fade-up">
        {/* شعار المطعم */}
        <div className="w-20 h-20 rounded-3xl bg-[#E7C94A] text-[#174D35] flex items-center justify-center shadow-2xl">
            <img src="./Logo.jpg" alt={RESTAURANT_CONFIG.name} className="w-full h-full object-cover rounded-xl" />
        </div>

        {/* اسم المطعم والشعار اللفظي */}
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            {RESTAURANT_CONFIG.name}
          </h1>
          <p className="text-xs sm:text-sm font-bold text-[#E7C94A]">
            {RESTAURANT_CONFIG.englishName} • {RESTAURANT_CONFIG.tagline}
          </p>
        </div>

        {/* شريط تحميل بسيط وأنيق */}
        <div className="w-44 h-1.5 rounded-full bg-white/15 overflow-hidden mt-2">
          <div
            style={{ animationDuration: `${duration}ms` }}
            className="h-full w-full bg-[#E7C94A] origin-right animate-splash-progress"
          />
        </div>

        <p className="text-xs font-medium text-white/75">
          جاري تجهيز قائمة الطعام...
        </p>
      </div>
    </div>
  );
}