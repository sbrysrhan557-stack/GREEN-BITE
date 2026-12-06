import { RESTAURANT_CONFIG } from '../config/restaurant';

/**
 * Formats a numeric value into a consistent currency string (e.g., "185 EGP")
 */
export function formatPrice(amount) {
  const numericAmount = Number(amount) || 0;
  return `${numericAmount.toLocaleString('en-US')} ${RESTAURANT_CONFIG.ordering.currency}`;
}

/**
 * Calculates line-item subtotal
 */
export function calculateItemSubtotal(price, quantity) {
  return (Number(price) || 0) * (Number(quantity) || 0);
}

/**
 * Centralized order totals calculation.
 * Ensures Delivery vs Pickup fee rules never drift between UI and WhatsApp payload.
 */
export function calculateOrderTotals(cartItems, orderType = 'delivery') {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + calculateItemSubtotal(item.price, item.quantity),
    0
  );

  const totalItemsCount = cartItems.reduce(
    (count, item) => count + (Number(item.quantity) || 0),
    0
  );

  const deliveryFee =
    orderType === 'delivery' && subtotal > 0
      ? Number(RESTAURANT_CONFIG.ordering.deliveryFee) || 0
      : 0;

  const total = subtotal + deliveryFee;

  return {
    subtotal,
    deliveryFee,
    total,
    totalItemsCount,
  };
}