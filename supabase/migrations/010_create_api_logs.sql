-- Create api_logs table (T022)
-- Logs Google Indexing API calls for debugging

CREATE TABLE IF NOT EXISTS api_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- API details
  api_name VARCHAR(100) NOT NULL, -- 'google_indexing_api', 'dodo_payments', etc.
  endpoint VARCHAR(500) NOT NULL,
  method VARCHAR(10) NOT NULL, -- 'GET', 'POST', 'PUT', 'DELETE'

  -- Related entity
  job_id UUID REFERENCES jobs(id) ON DELETE SET NULL,

  -- Request/Response
  request_payload JSONB,
  response_status INT, -- HTTP status code
  response_body JSONB,
  error_message TEXT,

  -- Performance
  duration_ms INT
);
