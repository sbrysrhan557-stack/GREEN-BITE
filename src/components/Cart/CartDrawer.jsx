import { useEffect, useState } from 'react';
import { FiShoppingBag, FiTrash2, FiX } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { calculateOrderTotals, formatPrice } from '../../utils/priceCalculator';
import CheckoutForm from '../Checkout/CheckoutForm';
import CartItem from './CartItem';

export default function CartDrawer() {
  const { cartItems, isCartOpen, closeCart, clearCart } = useCart();
  const [step, setStep] = useState('cart');
  const [confirmClear, setConfirmClear] = useState(false);

  const { subtotal, totalItemsCount } = calculateOrderTotals(cartItems, 'delivery');

  useEffect(() => {
    if (!isCartOpen) {
      setConfirmClear(false);
    }
  }, [isCartOpen]);

  useEffect(() => {
    if (cartItems.length === 0) {
      setStep('cart');
      setConfirmClear(false);
    }
  }, [cartItems.length]);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeCart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const handleClearCartClick = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    clearCart();
    setConfirmClear(false);
    setStep('cart');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="سلة الطلبات"
    >
      <div
        onClick={closeCart}
        className="animate-fade-in fixed inset-0 bg-[#202820]/60 backdrop-blur-xs transition-opacity"
      />

      <aside className="animate-drawer-in relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-r border-[#174D35]/15">
        <div className="px-5 py-4 bg-[#174D35] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#E7C94A] text-[#174D35] flex items-center justify-center">
              <FiShoppingBag className="text-lg" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-black leading-tight">
                {step === 'cart' ? 'سلة الطلبات' : 'إتمام الطلب'}
              </h2>
              <p className="text-xs text-white/80 tabular-nums">
                {totalItemsCount} {totalItemsCount === 1 ? 'صنف' : 'أصناف'} في السلة
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="إغلاق السلة"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C94A]"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-[#E6F0EC] text-[#174D35] flex items-center justify-center text-3xl">
                <FiShoppingBag />
              </div>
              <h3 className="text-lg font-extrabold text-[#202820]">سلتك فارغة حالياً</h3>
              <p className="text-sm text-[#777D75] max-w-xs">
                أضف أشهى الأصناف من قائمة الطعام لبدء طلبك عبر واتساب.
              </p>
              <a
                href="#menu"
                onClick={closeCart}
                className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-extrabold bg-[#174D35] text-[#E7C94A] hover:bg-[#0F3725] transition-colors"
              >
                تصفح قائمة الطعام
              </a>
            </div>
          ) : step === 'checkout' ? (
            <CheckoutForm onBackToCart={() => setStep('cart')} />
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#777D75]">الأصناف المختارة</span>

                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={handleClearCartClick}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:underline cursor-pointer"
                  >
                    <FiTrash2 />
                    <span>تفريغ السلة</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleClearCartClick}
                      className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 cursor-pointer"
                    >
                      تأكيد المسح
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F5EC] text-[#202820] text-xs font-bold border border-[#202820]/15 cursor-pointer"
                    >
                      إلغاء
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </>
          )}
        </div>

        {cartItems.length > 0 && step === 'cart' && (
          <div className="p-5 bg-[#F7F5EC] border-t border-[#174D35]/15 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#777D75]">المجموع الفرعي</span>
              <span className="text-lg font-black text-[#174D35] tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full py-3.5 px-4 rounded-xl text-sm font-black bg-[#174D35] text-[#E7C94A] hover:bg-[#0F3725] transition-colors shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174D35]"
            >
              متابعة لإتمام الطلب
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}