import { FiPlus } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/priceCalculator';
import ImageWithFallback from '../common/ImageWithFallback';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const isAvailable = Boolean(product.isAvailable);

  return (
    <article
      style={{ animationDelay: '40ms' }}
      className={`animate-fade-up group flex flex-col justify-between bg-white rounded-2xl border border-[#174D35]/15 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-[#174D35]/40 transition-all duration-200 ${
        !isAvailable ? 'opacity-75' : ''
      }`}
    >
      <div>
        {/* صورة المنتج */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#E6F0EC]">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full group-hover:scale-105 transition-transform duration-300"
          />

          {/* شارات الحالة */}
          <div className="absolute top-3 right-3 flex items-center gap-2">
            {product.isPopular && isAvailable && (
              <span className="px-3 py-1 rounded-lg text-xs font-extrabold bg-[#174D35] text-[#E7C94A] shadow-sm">
                الأكثر طلباً
              </span>
            )}
            {!isAvailable && (
              <span className="px-3 py-1 rounded-lg text-xs font-bold bg-[#202820] text-white shadow-sm">
                غير متوفر حالياً
              </span>
            )}
          </div>
        </div>

        {/* تفاصيل المنتج */}
        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2.5">
            <h3 className="text-base sm:text-lg font-extrabold text-[#202820] leading-snug group-hover:text-[#174D35] transition-colors">
              {product.name}
            </h3>
            <span className="px-2.5 py-1 rounded-lg bg-[#E6F0EC] text-[#174D35] text-sm font-black whitespace-nowrap tabular-nums shrink-0">
              {formatPrice(product.price)}
            </span>
          </div>

          <p className="mt-2.5 text-xs sm:text-sm text-[#777D75] line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>

      {/* زر الإضافة للسلة */}
      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1">
        <button
          type="button"
          disabled={!isAvailable}
          onClick={() => addToCart(product, 1)}
          className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-extrabold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174D35] ${
            isAvailable
              ? 'bg-[#174D35] text-white hover:bg-[#0F3725] active:scale-[0.98] cursor-pointer shadow-2xs'
              : 'bg-[#F7F5EC] text-[#777D75] cursor-not-allowed border border-[#202820]/10'
          }`}
        >
          <FiPlus className="text-base text-[#E7C94A]" />
          <span>{isAvailable ? 'أضف إلى السلة' : 'نفدت الكمية'}</span>
        </button>
      </div>
    </article>
  );
}