/**
 * التحقق من صحة أرقام الموبايل المصرية:
 * يقبل 010xxxxxxxx و 011xxxxxxxx و 012xxxxxxxx و 015xxxxxxxx
 * مع دعم البادئة +20 أو 0020 والمسافات أو الشرطات
 */
export function isValidEgyptianPhone(phone) {
  if (!phone) return false;
  const cleaned = phone.replace(/[\s\-()]/g, '');
  const egyptPhoneRegex = /^(?:\+?20|0020)?0?1[0125][0-9]{8}$/;
  return egyptPhoneRegex.test(cleaned);
}

/**
 * التحقق من بيانات نموذج إتمام الطلب حسب نوع الطلب ('delivery' | 'pickup')
 */
export function validateCheckoutForm(formData, orderType, cartItemsCount) {
  const errors = {};

  if (!cartItemsCount || cartItemsCount <= 0) {
    errors.cart = 'السلة فارغة. أضف صنفاً واحداً على الأقل قبل إتمام الطلب.';
  }

  if (!formData.fullName || formData.fullName.trim().length < 3) {
    errors.fullName = 'برجاء إدخال الاسم بالكامل (3 أحرف على الأقل).';
  }

  if (!formData.phone || !formData.phone.trim()) {
    errors.phone = 'رقم الموبايل مطلوب.';
  } else if (!isValidEgyptianPhone(formData.phone)) {
    errors.phone = 'برجاء إدخال رقم موبايل مصري صحيح (مثال: 01012345678).';
  }

  if (orderType === 'delivery') {
    if (!formData.area || formData.area.trim().length < 2) {
      errors.area = 'برجاء إدخال المدينة أو المنطقة.';
    }

    if (!formData.street || formData.street.trim().length < 3) {
      errors.street = 'برجاء إدخال اسم الشارع.';
    }

    if (!formData.building || formData.building.trim().length < 1) {
      errors.building = 'رقم العمارة أو المبنى مطلوب.';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export default validateCheckoutForm;