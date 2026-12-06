import { FiArrowLeft, FiClock, FiShield, FiStar } from 'react-icons/fi';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { useCart } from '../context/CartContext';
import ImageWithFallback from './common/ImageWithFallback';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85';

export default function Hero() {
  const { openCart } = useCart();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#174D35] text-white pt-10 pb-16 sm:pt-14 sm:pb-22"
    >
      {/* لمسة ديكورية خفيفة باللون الأخضر الداكن */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#0F3725]/70 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-[#E7C94A]/10 blur-2xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* النصوص والأزرار */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 border border-white/15 text-[#E7C94A] text-xs sm:text-sm font-bold">
              <FiStar className="text-[#E7C94A]" />
              <span>{RESTAURANT_CONFIG.tagline}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15]">
              نكهات غنية تُحضّر طازجة،{' '}
              <span className="text-[#E7C94A]">وتصلك ساخنة</span> أينما كنت.
            </h1>

            <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
              {RESTAURANT_CONFIG.shortDescription}
            </p>

            {/* أزرار الإجراء الرئيسية */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm sm:text-base font-extrabold bg-[#E7C94A] text-[#202820] hover:bg-[#dcb92d] transition-colors shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>استكشف المنيو</span>
                <FiArrowLeft className="text-lg" />
              </a>

              <button
                type="button"
                onClick={openCart}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-white/12 text-white border border-white/25 hover:bg-white/20 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C94A]"
              >
                <span>اطلب الآن</span>
              </button>
            </div>

            {/* مميزات سريعة */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-6 border-t border-white/15">
              <div className="flex items-center gap-3 bg-[#0F3725]/75 border border-white/10 p-3.5 rounded-2xl">
                <span className="w-9 h-9 rounded-xl bg-[#E7C94A] text-[#174D35] flex items-center justify-center shrink-0">
                  <FiClock className="text-lg" />
                </span>
                <div>
                  <p className="font-medium text-xs text-white/75">مدة التوصيل</p>
                  <p className="font-bold text-sm text-white">
                    {RESTAURANT_CONFIG.ordering.estimatedDeliveryTime}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#0F3725]/75 border border-white/10 p-3.5 rounded-2xl">
                <span className="w-9 h-9 rounded-xl bg-[#E7C94A] text-[#174D35] flex items-center justify-center shrink-0">
                  <FiShield className="text-lg" />
                </span>
                <div>
                  <p className="font-medium text-xs text-white/75">جودة المكونات</p>
                  <p className="font-bold text-sm text-white">طازج 100% يومياً</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#0F3725]/75 border border-white/10 p-3.5 rounded-2xl">
                <span className="w-9 h-9 rounded-xl bg-[#E7C94A] text-[#174D35] flex items-center justify-center shrink-0">
                  <FiStar className="text-lg" />
                </span>
                <div>
                  <p className="font-medium text-xs text-white/75">طريقة الطلب</p>
                  <p className="font-bold text-sm text-white">طلب فوري عبر واتساب</p>
                </div>
              </div>
            </div>
          </div>

          {/* الصورة الرئيسية */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden bg-[#0F3725] p-3 shadow-2xl border border-white/15">
              <ImageWithFallback
                src={HERO_IMAGE}
                alt="برجر جرين بايت سماش المميز"
                className="w-full h-72 sm:h-96 lg:h-[430px] rounded-2xl"
              />
              <div className="mt-3 px-4 py-3 flex items-center justify-between bg-white text-[#202820] rounded-2xl">
                <div>
                  <p className="text-xs font-extrabold text-[#174D35]">
                    الأكثر طلباً اليوم
                  </p>
                  <p className="text-sm sm:text-base font-black text-[#202820]">
                    جرين بايت سماش المميز
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-xl bg-[#174D35] text-[#E7C94A] text-sm font-black tabular-nums">
                  185 ج.م
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}