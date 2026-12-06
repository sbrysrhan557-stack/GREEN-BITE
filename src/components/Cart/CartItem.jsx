import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { calculateItemSubtotal, formatPrice } from '../../utils/priceCalculator';
import ImageWithFallback from '../common/ImageWithFallback';

export default function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const lineTotal = calculateItemSubtotal(item.price, item.quantity);

  return (
    <div className="flex gap-3 p-3.5 rounded-2xl bg-[#F7F5EC] border border-[#174D35]/15">
      <ImageWithFallback
        src={item.image}
        alt={item.name}
        className="w-20 h-20 rounded-xl shrink-0 bg-white"
      />

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-sm font-extrabold text-[#202820] leading-snug line-clamp-2">
            {item.name}
          </h4>
          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
            aria-label={`حذف ${item.name} من السلة`}
            className="text-[#777D75] hover:text-red-600 p-1 rounded-lg transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174D35]"
          >
            <FiTrash2 className="text-base" />
          </button>
        </div>

        <p className="text-xs text-[#777D75] mt-0.5 tabular-nums">
          سعر الوحدة: {formatPrice(item.price)}
        </p>

        <div className="flex items-center justify-between gap-2 mt-2.5">
          {/* أزرار التحكم بالكمية */}
          <div className="inline-flex items-center rounded-xl bg-white border border-[#174D35]/20 overflow-hidden">
            <button
              type="button"
              onClick={() => decreaseQuantity(item.id)}
              aria-label={`تقليل كمية ${item.name}`}
              className="w-7 h-7 flex items-center justify-center text-[#174D35] hover:bg-[#E6F0EC] transition-colors cursor-pointer"
            >
              <FiMinus className="text-xs" />
            </button>
            <span className="px-2.5 text-xs font-black text-[#202820] tabular-nums">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => increaseQuantity(item.id)}
              aria-label={`زيادة كمية ${item.name}`}
              className="w-7 h-7 flex items-center justify-center text-[#174D35] hover:bg-[#E6F0EC] transition-colors cursor-pointer"
            >
              <FiPlus className="text-xs" />
            </button>
          </div>

          <span className="text-sm font-black text-[#174D35] tabular-nums">
            {formatPrice(lineTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}