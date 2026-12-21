import emailjs from '@emailjs/browser';
import type { BagItem } from '../context/CartContext';

export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'Coffee-Shop',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_j9gnzdo',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '0X-4R22YOXD68W6aj',
  toEmail: 'sundaramanibharath@gmail.com',
};

export interface OrderEmailPayload {
  orderId: string;
  customerName: string;
  customerEmail: string;
  pickupWindow: string;
  paymentMethod: string;
  paymentStatus: string;
  items: BagItem[];
  subtotal: number;
}

export async function sendOrderEmail(payload: OrderEmailPayload): Promise<void> {
  const orderItemsText = payload.items
    .map((item) => {
      const options = [item.tempOption, item.milkOption].filter(Boolean).join(', ');
      const label = options ? `${item.name} (${options})` : item.name;
      return `${item.quantity}x ${label} — ₹${Math.round(item.numericPrice * item.quantity)}`;
    })
    .join('\n');

  const orderTime = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date());

  const templateParams = {
    order_id: payload.orderId,
    order_time: orderTime,
    customer_name: payload.customerName,
    customer_email: payload.customerEmail,
    to_email: EMAILJS_CONFIG.toEmail,
    pickup_window: payload.pickupWindow,
    payment_method: payload.paymentMethod,
    payment_status: payload.paymentStatus,
    order_items: orderItemsText,
    order_total: `₹${Math.round(payload.subtotal)}`,
    // Compatibility aliases if default template fields remain
    name: payload.customerName,
    email: payload.customerEmail,
    time: orderTime,
    message: `Order ${payload.orderId} (${payload.paymentMethod} - ${payload.paymentStatus})\nPickup: ${payload.pickupWindow}\n\n${orderItemsText}\n\nTotal: ₹${Math.round(payload.subtotal)}`,
  };

  await emailjs.send(
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templateId,
    templateParams,
    { publicKey: EMAILJS_CONFIG.publicKey }
  );
}
