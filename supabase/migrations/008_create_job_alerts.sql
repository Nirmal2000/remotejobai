-- Create job_alerts table (T020)
-- Stores job alert subscriptions with filter criteria

CREATE TABLE IF NOT EXISTS job_alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_seeker_id UUID NOT NULL REFERENCES job_seekers(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Filter criteria (stored as JSONB)
  filters JSONB NOT NULL,
  -- Example: { "role_keyword": "AI Engineer", "remote": true, "location": "US", "job_type": "full-time" }

  -- Status
  status VARCHAR(20) NOT NULL DEFAULT 'active', -- 'active', 'unsubscribed'
  last_sent_at TIMESTAMPTZ,

  CONSTRAINT valid_status CHECK (status IN ('active', 'unsubscribed'))
);

-- Add update trigger for updated_at
CREATE TRIGGER update_job_alerts_updated_at
  BEFORE UPDATE ON job_alerts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
