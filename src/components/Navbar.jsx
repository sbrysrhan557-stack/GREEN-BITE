import { useEffect, useState } from 'react';
import { FiMenu, FiShoppingBag, FiX } from 'react-icons/fi';
import { MdEco } from 'react-icons/md';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { useCart } from '../context/CartContext';
import { calculateOrderTotals } from '../utils/priceCalculator';

const NAV_LINKS = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'قائمة الطعام', href: '#menu' },
  { label: 'عن المطعم', href: '#about' },
  { label: 'تواصل معنا', href: '#contact' },
];

export default function Navbar() {
  const { cartItems, openCart } = useCart();
  const { totalItemsCount } = calculateOrderTotals(cartItems, 'delivery');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 bg-[#174D35] text-white ${
        scrolled ? 'shadow-lg border-b border-white/15' : 'border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* الشعار واسم المطعم */}
        <a
          href="#home"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C94A] rounded-xl"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#E7C94A] text-[#174D35] flex items-center justify-center shadow-sm">
            <img src="./Logo.jpg" alt={RESTAURANT_CONFIG.name} className="w-full h-full object-cover rounded-xl" />
          </span>
          <div className="leading-tight">
            <span className="block font-black tracking-tight text-lg sm:text-xl text-white">
              {RESTAURANT_CONFIG.name}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-[#E7C94A]">
              {RESTAURANT_CONFIG.englishName} • {RESTAURANT_CONFIG.location.city}
            </span>
          </div>
        </a>

        {/* روابط التنقل للديسكتوب */}
        <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-white/90 hover:text-[#E7C94A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C94A] rounded-lg px-1.5 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* الأزرار: المنيو السريع + السلة + قائمة الموبايل */}
        <div className="flex items-center gap-2.5">
          <a
            href="#menu"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-bold bg-white/12 text-white border border-white/20 hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C94A]"
          >
            تصفح المنيو
          </a>

          <button
            type="button"
            onClick={openCart}
            aria-label={`فتح السلة وبها ${totalItemsCount} أصناف`}
            className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-extrabold bg-[#E7C94A] text-[#202820] hover:bg-[#dcb92d] transition-colors shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <FiShoppingBag className="text-base text-[#174D35]" />
            <span>السلة</span>
            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-xs font-black bg-[#174D35] text-white tabular-nums">
              {totalItemsCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C94A]"
          >
            {mobileMenuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F3725] border-t border-white/10 px-4 py-4 space-y-2 shadow-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-base font-bold text-white hover:bg-white/10 hover:text-[#E7C94A]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}