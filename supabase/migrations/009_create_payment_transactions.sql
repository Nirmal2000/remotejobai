-- Create payment_transactions table (T021)
-- Tracks payment transactions for featured job postings

CREATE TABLE IF NOT EXISTS payment_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Payment provider
  provider VARCHAR(50) NOT NULL DEFAULT 'dodo_payments', -- 'dodo_payments', 'polar'
  provider_transaction_id VARCHAR(255) NOT NULL UNIQUE,

  -- Amount
  amount INT NOT NULL, -- Amount in cents
  currency VARCHAR(3) NOT NULL, -- ISO 4217 (USD, EUR, etc.)

  -- Status
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  -- Values: 'pending', 'completed', 'failed', 'refunded', 'cancelled'

  -- Metadata
  metadata JSONB,

  CONSTRAINT valid_status CHECK (status IN ('pending', 'completed', 'failed', 'refunded', 'cancelled')),
  CONSTRAINT valid_amount CHECK (amount > 0)
);
