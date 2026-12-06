import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { MdEco } from 'react-icons/md';
import { RESTAURANT_CONFIG } from '../config/restaurant';

export default function Footer() {
  const year = new Date().getFullYear();
  const whatsappQuickUrl = `https://wa.me/${RESTAURANT_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, '')}`;

  return (
    <footer className="bg-[#0F3725] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#E7C94A] text-[#174D35] flex items-center justify-center">
            <img src="./Logo.jpg" alt={RESTAURANT_CONFIG.name} className="w-full h-full object-cover rounded-xl" />
            </span>
            <div>
              <p className="text-lg font-black text-white">{RESTAURANT_CONFIG.name}</p>
              <p className="text-xs text-[#E7C94A] font-semibold">{RESTAURANT_CONFIG.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-bold text-white/85">
            <a href="#home" className="hover:text-[#E7C94A] transition-colors">
              الرئيسية
            </a>
            <a href="#menu" className="hover:text-[#E7C94A] transition-colors">
              قائمة الطعام
            </a>
            <a href="#about" className="hover:text-[#E7C94A] transition-colors">
              عن المطعم
            </a>
            <a href="#contact" className="hover:text-[#E7C94A] transition-colors">
              تواصل معنا
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={whatsappQuickUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="واتساب المطعم"
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#E7C94A] hover:text-[#174D35] flex items-center justify-center transition-colors"
            >
              <FaWhatsapp />
            </a>
            <a
              href={RESTAURANT_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="إنستغرام"
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#E7C94A] hover:text-[#174D35] flex items-center justify-center transition-colors"
            >
              <FaInstagram />
            </a>
            <a
              href={RESTAURANT_CONFIG.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="فيسبوك"
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#E7C94A] hover:text-[#174D35] flex items-center justify-center transition-colors"
            >
              <FaFacebookF />
            </a>
            <a
              href={RESTAURANT_CONFIG.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تيك توك"
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#E7C94A] hover:text-[#174D35] flex items-center justify-center transition-colors"
            >
              <FaTiktok />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>
            © {year} {RESTAURANT_CONFIG.name} ({RESTAURANT_CONFIG.englishName}). جميع الحقوق محفوظة.
          </p>
          <p>{RESTAURANT_CONFIG.location.address}</p>
        </div>
      </div>
    </footer>
  );
}