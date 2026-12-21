export const RAZORPAY_KEY_ID =
  import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_UEanEFKDDHQbJR';

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

interface RazorpayFailureResponse {
  error?: {
    description?: string;
    reason?: string;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: 'payment.failed', cb: (response: RazorpayFailureResponse) => void) => void;
}

interface RazorpayConstructor {
  new (options: Record<string, unknown>): RazorpayInstance;
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

let scriptPromise: Promise<void> | null = null;

export function loadRazorpayScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Razorpay Checkout requires a browser environment.'));
  }
  if (window.Razorpay) {
    return Promise.resolve();
  }
  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => {
          scriptPromise = null;
          reject(new Error('Failed to load Razorpay Checkout script.'));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error('Unable to load Razorpay Checkout. Check your network or ad blocker.'));
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
}

export interface RazorpayCheckoutInput {
  orderId: string;
  amountRupees: number;
  customerName: string;
  customerEmail: string;
  description: string;
}

export async function openRazorpayTestCheckout(
  input: RazorpayCheckoutInput
): Promise<{ paymentId: string }> {
  await loadRazorpayScript();

  const Razorpay = window.Razorpay;
  if (!Razorpay) {
    throw new Error('Razorpay SDK unavailable after loading.');
  }

  return new Promise((resolve, reject) => {
    let settled = false;

    const rzp = new Razorpay({
      key: RAZORPAY_KEY_ID,
      amount: Math.round(input.amountRupees * 100), // paise
      currency: 'INR',
      name: 'NOIRÉ COFFEE',
      description: input.description,
      prefill: {
        name: input.customerName,
        email: input.customerEmail,
      },
      notes: {
        bar_order_id: input.orderId,
      },
      theme: {
        color: '#B77A4C',
      },
      modal: {
        ondismiss: () => {
          if (!settled) {
            settled = true;
            reject(new Error('CANCELLED'));
          }
        },
      },
      handler: (response: RazorpaySuccessResponse) => {
        if (!settled) {
          settled = true;
          resolve({ paymentId: response.razorpay_payment_id });
        }
      },
    });

    rzp.on('payment.failed', (resp: RazorpayFailureResponse) => {
      if (!settled) {
        settled = true;
        reject(new Error(resp.error?.description || 'Razorpay test payment failed.'));
      }
    });

    rzp.open();
  });
}
