import { useState } from 'react';
import { FiCheckCircle, FiExternalLink, FiShoppingBag, FiTruck } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { RESTAURANT_CONFIG } from '../../config/restaurant';
import { useCart } from '../../context/CartContext';
import { validateCheckoutForm } from '../../utils/validation';
import { generateWhatsAppUrl } from '../../utils/whatsappMessage';
import OrderSummary from '../Cart/OrderSummary';
import DeliveryFields from './DeliveryFields';
import PickupFields from './PickupFields';

const INITIAL_FORM_STATE = {
  fullName: '',
  phone: '',
  area: '',
  street: '',
  building: '',
  floorApartment: '',
  deliveryInstructions: '',
  pickupTime: '',
  pickupNotes: '',
};

export default function CheckoutForm({ onBackToCart }) {
  const { cartItems, clearCart } = useCart();
  const [orderType, setOrderType] = useState('delivery');
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingOrderUrl, setPendingOrderUrl] = useState('');

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleOrderTypeChange = (nextType) => {
    setOrderType(nextType);
    setPendingOrderUrl('');
    setErrors((prev) => {
      const next = { ...prev };
      delete next.area;
      delete next.street;
      delete next.building;
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = validateCheckoutForm(formData, orderType, cartItems.length);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const whatsappUrl = generateWhatsAppUrl({
      cartItems,
      orderType,
      customerInfo: formData,
    });

    setPendingOrderUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setIsSubmitting(false);
  };

  const handleConfirmSentAndClear = () => {
    clearCart();
    setFormData(INITIAL_FORM_STATE);
    setPendingOrderUrl('');
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errors.cart && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
          {errors.cart}
        </div>
      )}

      {/* اختيار نوع الطلب: توصيل أو استلام من المطعم */}
      <div>
        <span className="block text-xs font-extrabold text-[#202820] mb-2">
          اختر طريقة استلام الطلب
        </span>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => handleOrderTypeChange('delivery')}
            className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition-all cursor-pointer ${
              orderType === 'delivery'
                ? 'bg-[#174D35] text-[#E7C94A] border-[#174D35] shadow-xs'
                : 'bg-white text-[#202820] border-[#174D35]/20 hover:bg-[#F7F5EC]'
            }`}
          >
            <FiTruck className="text-base" />
            <span>توصيل للمنزل</span>
          </button>

          <button
            type="button"
            onClick={() => handleOrderTypeChange('pickup')}
            className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition-all cursor-pointer ${
              orderType === 'pickup'
                ? 'bg-[#174D35] text-[#E7C94A] border-[#174D35] shadow-xs'
                : 'bg-white text-[#202820] border-[#174D35]/20 hover:bg-[#F7F5EC]'
            }`}
          >
            <FiShoppingBag className="text-base" />
            <span>استلام من الفرع</span>
          </button>
        </div>
      </div>

      {/* البيانات الأساسية المشتركة */}
      <div className="space-y-3.5">
        <div>
          <label htmlFor="fullName" className="block text-xs font-extrabold text-[#202820] mb-1">
            الاسم بالكامل <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleFieldChange}
            placeholder="اكتب اسمك الثلاثي أو الكامل"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#174D35]/20 text-sm text-[#202820] focus:outline-none focus:border-[#174D35] focus:ring-2 focus:ring-[#174D35]/20"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-bold text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-extrabold text-[#202820] mb-1">
            رقم الموبايل <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            dir="ltr"
            value={formData.phone}
            onChange={handleFieldChange}
            placeholder="01012345678"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#174D35]/20 text-sm text-[#202820] text-right tabular-nums focus:outline-none focus:border-[#174D35] focus:ring-2 focus:ring-[#174D35]/20"
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-bold text-red-600">{errors.phone}</p>
          )}
        </div>
      </div>

      {/* الحقول الخاصة بكل طريقة */}
      {orderType === 'delivery' ? (
        <DeliveryFields
          formData={formData}
          errors={errors}
          onChange={handleFieldChange}
        />
      ) : (
        <PickupFields formData={formData} onChange={handleFieldChange} />
      )}

      {/* ملخص الطلب */}
      <OrderSummary cartItems={cartItems} orderType={orderType} />

      {/* تنبيه ما بعد فتح واتساب */}
      {pendingOrderUrl && (
        <div className="p-4 rounded-2xl bg-[#E6F0EC] border border-[#174D35]/30 space-y-2.5">
          <div className="flex items-start gap-2 text-[#174D35] text-xs sm:text-sm font-extrabold">
            <FiCheckCircle className="text-lg shrink-0 mt-0.5" />
            <span>
              تم تجهيز رسالة الطلب وفتح واتساب في تبويب جديد. يرجى الضغط على زر <strong>إرسال</strong> داخل واتساب لتأكيد طلبك مع {RESTAURANT_CONFIG.name}.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <a
              href={pendingOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#174D35] hover:underline"
            >
              <span>إعادة فتح واتساب</span>
              <FiExternalLink />
            </a>

            <button
              type="button"
              onClick={handleConfirmSentAndClear}
              className="px-3 py-1.5 rounded-lg bg-[#174D35] text-white text-xs font-bold hover:bg-[#0F3725] cursor-pointer"
            >
              أرسلت الطلب – تفريغ السلة
            </button>
          </div>
        </div>
      )}

      {/* أزرار الإرسال والعودة */}
      <div className="space-y-2.5 pt-1">
        <button
          type="submit"
          disabled={isSubmitting || cartItems.length === 0}
          className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-sm font-black bg-[#174D35] text-[#E7C94A] hover:bg-[#0F3725] transition-colors shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174D35]"
        >
          <FaWhatsapp className="text-xl" />
          <span>{isSubmitting ? 'جاري تجهيز الطلب...' : 'إرسال الطلب عبر واتساب'}</span>
        </button>

        <button
          type="button"
          onClick={onBackToCart}
          className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-white text-[#202820] border border-[#174D35]/20 hover:bg-[#F7F5EC] transition-colors cursor-pointer"
        >
          العودة لتعديل السلة
        </button>
      </div>
    </form>
  );
}