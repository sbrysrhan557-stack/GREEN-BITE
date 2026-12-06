import { FiClock, FiExternalLink, FiMapPin, FiPhone } from 'react-icons/fi';
import { RESTAURANT_CONFIG } from '../config/restaurant';

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-20 bg-[#174D35] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* قصة المطعم والمميزات */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="inline-block px-3 py-1 rounded-lg bg-white/12 text-[#E7C94A] text-xs font-extrabold">
              عن {RESTAURANT_CONFIG.name}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              مكونات طازجة.. وجودة لا تقبل المساومة.
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed pt-1">
              {RESTAURANT_CONFIG.story}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {RESTAURANT_CONFIG.highlights.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-[#0F3725] border border-white/12 space-y-2.5"
              >
                <span className="inline-block w-3 h-3 rounded-full bg-[#E7C94A]" />
                <h3 className="text-base font-extrabold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* بطاقات الموقع ومواعيد العمل والتواصل */}
        <div id="contact" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-white text-[#202820] shadow-md space-y-2.5">
            <div className="flex items-center gap-2 text-[#174D35] font-extrabold text-sm">
              <FiMapPin className="text-lg" />
              <span>عنوان المطعم</span>
            </div>
            <p className="text-sm text-[#202820] font-bold">
              {RESTAURANT_CONFIG.location.address}
            </p>
            <a
              href={RESTAURANT_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#174D35] hover:underline pt-1"
            >
              <span>افتح الموقع على خرائط جوجل</span>
              <FiExternalLink />
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-white text-[#202820] shadow-md space-y-2.5">
            <div className="flex items-center gap-2 text-[#174D35] font-extrabold text-sm">
              <FiClock className="text-lg" />
              <span>مواعيد العمل</span>
            </div>
            <ul className="space-y-1.5 text-sm text-[#202820]">
              {RESTAURANT_CONFIG.hours.map((slot) => (
                <li key={slot.days} className="flex justify-between gap-2 text-xs sm:text-sm">
                  <span className="text-[#777D75] font-medium">{slot.days}</span>
                  <span className="font-extrabold tabular-nums">{slot.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-white text-[#202820] shadow-md space-y-2.5">
            <div className="flex items-center gap-2 text-[#174D35] font-extrabold text-sm">
              <FiPhone className="text-lg" />
              <span>التواصل المباشر</span>
            </div>
            <p dir="ltr" className="text-base font-black text-[#174D35] text-right tabular-nums">
              {RESTAURANT_CONFIG.contact.phoneDisplay}
            </p>
            <p className="text-xs text-[#777D75] font-medium">{RESTAURANT_CONFIG.contact.email}</p>
          </div>
        </div>
      </div>
    </section>
  );
}