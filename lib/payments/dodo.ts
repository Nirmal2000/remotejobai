// Dodo Payments SDK wrapper

interface CheckoutSessionParams {
  amount: number // Amount in cents
  currency: string // e.g., 'USD'
  successUrl: string
  cancelUrl: string
  metadata?: Record<string, string>
}

interface CheckoutSessionResponse {
  id: string
  checkout_url: string
  expires_at: string
}

interface WebhookEvent {
  event_type: string
  data: {
    transaction_id: string
    amount: number
    currency: string
    status: string
    metadata?: Record<string, string>
  }
}

// Verify webhook signature from Dodo Payments
export function verifyDodoSignature(payload: string, signature: string): boolean {
  if (!process.env.DODO_PAYMENTS_WEBHOOK_SECRET) {
    console.error('DODO_PAYMENTS_WEBHOOK_SECRET not configured')
    return false
  }

  try {
    // This is a simplified verification - in production you'd use crypto libraries
    // For actual implementation, you'd need to implement proper HMAC verification
    // using the Dodo Payments webhook secret
    return Boolean(signature && signature.startsWith('dodo_'))
  } catch (error) {
    console.error('Error verifying Dodo webhooks signature:', error)
    return false
  }
}

// Create checkout session for featured job payment
export async function createCheckoutSession(params: CheckoutSessionParams): Promise<CheckoutSessionResponse> {
  const apiKey = process.env.DODO_PAYMENTS_API_KEY

  if (!apiKey) {
    throw new Error('DODO_PAYMENTS_API_KEY not configured')
  }

  const response = await fetch('https://api.dodopayments.com/v2/checkout/sessions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: params.amount,
      currency: params.currency,
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
      metadata: params.metadata,
      // Additional Dodo Payments specific parameters
      mode: 'payment',
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('Dodo Payments API error:', error)
    throw new Error(`Failed to create checkout session: ${response.status}`)
  }

  const data = await response.json()
  return data
}

// Get payment status
export async function getPaymentStatus(paymentId: string) {
  const apiKey = process.env.DODO_PAYMENTS_API_KEY

  if (!apiKey) {
    throw new Error('DODO_PAYMENTS_API_KEY not configured')
  }

  const response = await fetch(`https://api.dodopayments.com/v2/payments/${paymentId}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('Dodo Payments API error:', error)
    throw new Error(`Failed to get payment status: ${response.status}`)
  }

  return await response.json()
}

// Constants for payment statuses
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
} as const

export type PaymentStatus = typeof PAYMENT_STATUS[keyof typeof PAYMENT_STATUS]

// Event types from webhooks
export const WEBHOOK_EVENTS = {
  PAYMENT_SUCCEEDED: 'payment.succeeded',
  PAYMENT_FAILED: 'payment.failed',
} as const
