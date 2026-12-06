import { RESTAURANT_CONFIG } from '../config/restaurant';
import { calculateItemSubtotal, calculateOrderTotals, formatPrice } from './priceCalculator';

export function buildWhatsAppOrderMessage({ cartItems, orderType, customerInfo }) {
  const { subtotal, deliveryFee, total } = calculateOrderTotals(cartItems, orderType);
  const isDelivery = orderType === 'delivery';

  const lines = [
    `*طلب جديد — ${RESTAURANT_CONFIG.name}*`,
    `==============================`,
    `*نوع الطلب:* ${isDelivery ? 'توصيل للمنزل' : 'استلام من الفرع'}`,
    `*اسم العميل:* ${customerInfo.fullName.trim()}`,
    `*رقم الموبايل:* ${customerInfo.phone.trim()}`,
  ];

  if (isDelivery) {
    lines.push(``, `*عنوان التوصيل:*`);
    lines.push(`• المدينة / المنطقة: ${customerInfo.area.trim()}`);
    lines.push(`• الشارع: ${customerInfo.street.trim()}`);
    lines.push(`• العمارة / المبنى: ${customerInfo.building.trim()}`);
    if (customerInfo.floorApartment?.trim()) {
      lines.push(`• الدور / الشقة: ${customerInfo.floorApartment.trim()}`);
    }
    if (customerInfo.deliveryInstructions?.trim()) {
      lines.push(`• ملاحظات التوصيل: ${customerInfo.deliveryInstructions.trim()}`);
    }
  } else {
    if (customerInfo.pickupTime?.trim()) {
      lines.push(`*وقت الاستلام المفضّل:* ${customerInfo.pickupTime.trim()}`);
    }
    if (customerInfo.pickupNotes?.trim()) {
      lines.push(`*ملاحظات الطلب:* ${customerInfo.pickupNotes.trim()}`);
    }
  }

  lines.push(``, `*الأصناف المطلوبة:*`);

  cartItems.forEach((item, index) => {
    const itemTotal = calculateItemSubtotal(item.price, item.quantity);
    lines.push(
      `${index + 1}. *${item.name}*`,
      `   الكمية: ${item.quantity} × ${formatPrice(item.price)} = *${formatPrice(itemTotal)}*`
    );
  });

  lines.push(
    ``,
    `==============================`,
    `*المجموع الفرعي:* ${formatPrice(subtotal)}`,
    `*رسوم التوصيل:* ${isDelivery ? formatPrice(deliveryFee) : '0 ج.م (استلام من الفرع)'}`,
    `*الإجمالي النهائي:* *${formatPrice(total)}*`,
    `==============================`,
    `برجاء تأكيد الطلب. شكراً لكم!`
  );

  return lines.join('\n');
}

export function generateWhatsAppUrl(orderPayload) {
  const message = buildWhatsAppOrderMessage(orderPayload);
  const encodedMessage = encodeURIComponent(message);
  const cleanNumber = RESTAURANT_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}