export const COMMISSION_RATE = 0.1;

export function calculateCommission(amount) {
  const commission = amount * COMMISSION_RATE;
  return {
    commission,
    payout: amount - commission
  };
}

export async function createRazorpayOrder({ amount, currency = 'INR', receipt }) {
  // In a real integration, use Razorpay SDK with server-side key secret.
  // This placeholder mocks the response structure for UI prototyping.
  const orderId = `order_${Date.now()}`;
  return {
    id: orderId,
    amount,
    currency,
    commission: amount * COMMISSION_RATE,
    receipt: receipt ?? orderId,
    status: 'created'
  };
}

