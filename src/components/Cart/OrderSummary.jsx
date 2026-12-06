import { calculateOrderTotals, formatPrice } from '../../utils/priceCalculator';

export default function OrderSummary({ cartItems, orderType = 'delivery' }) {
  const { subtotal, deliveryFee, total, totalItemsCount } = calculateOrderTotals(
    cartItems,
    orderType
  );

  const isDelivery = orderType === 'delivery';

  return (
    <div className="rounded-2xl bg-[#F7F5EC] border border-[#174D35]/20 p-4 space-y-2.5">
      <div className="flex items-center justify-between text-xs font-bold text-[#174D35]">
        <span>ملخص الطلب</span>
        <span className="tabular-nums">{totalItemsCount} {totalItemsCount === 1 ? 'صنف' : 'أصناف'}</span>
      </div>

      {/* قائمة مختصرة بالأصناف والأسعار */}
      <div className="space-y-1.5 pt-1 border-t border-[#202820]/10 max-h-36 overflow-y-auto">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 text-xs text-[#202820]"
          >
            <span className="truncate font-medium">
              {item.name} <strong className="text-[#174D35]">× {item.quantity}</strong>
            </span>
            <span className="font-bold tabular-nums shrink-0">
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-[#202820]/10 space-y-1.5 text-xs sm:text-sm">
        <div className="flex items-center justify-between text-[#777D75] font-semibold">
          <span>المجموع الفرعي</span>
          <span className="text-[#202820] font-bold tabular-nums">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between text-[#777D75] font-semibold">
          <span>رسوم التوصيل ({isDelivery ? 'توصيل' : 'استلام من الفرع'})</span>
          <span className="text-[#202820] font-bold tabular-nums">
            {isDelivery ? formatPrice(deliveryFee) : formatPrice(0)}
          </span>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#174D35]/15 text-base font-black text-[#174D35]">
          <span>الإجمالي النهائي</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}