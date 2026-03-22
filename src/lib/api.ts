import axios from 'axios';
import type { RoastResponse, PaymentOrder, PaymentVerify } from '@/types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080',
  timeout: 60000,
});

// Step 1: Parse + Roast (one call through gateway)
export async function uploadAndRoast(file: File): Promise<RoastResponse> {
  const form = new FormData();
  form.append('file', file);

  const { data } = await api.post<RoastResponse>('/api/roast', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

// Step 2: Create Razorpay order
export async function createOrder(sessionId: string, email: string): Promise<PaymentOrder> {
  const { data } = await api.post<PaymentOrder>('/api/payment/create-order', {
    sessionId,
    email,
    amount: 49900, // ₹499 in paise
    currency: 'INR',
  });
  return data;
}

// Step 3: Verify payment + trigger email rewrite
export async function verifyPayment(payload: PaymentVerify): Promise<{ success: boolean }> {
  const { data } = await api.post('/api/payment/verify', payload);
  return data;
}
