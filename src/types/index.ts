export interface RoastResponse {
  score: number;
  roast: string;
  suggestions: string;
  sessionId: string;
}

export interface ParseResponse {
  text: string;
  fileName: string;
  fileType: string;
  sessionId: string;
}

export interface PaymentOrder {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

export interface PaymentVerify {
  razorpayPaymentId: string;
  razorpayOrderId: string;
  razorpaySignature: string;
  email: string;
  sessionId: string;
}

export type AppStep = 'upload' | 'loading' | 'results' | 'paying';
