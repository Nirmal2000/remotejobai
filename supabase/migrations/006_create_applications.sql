-- Create applications table (T018)
-- Tracks job applications submitted by job seekers

CREATE TABLE IF NOT EXISTS applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_seeker_id UUID NOT NULL REFERENCES job_seekers(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Resume snapshot (path at time of application)
  resume_file_path VARCHAR(500) NOT NULL,

  -- Application status
  status VARCHAR(20) NOT NULL DEFAULT 'submitted', -- 'submitted', 'viewed', 'rejected', 'shortlisted'

  CONSTRAINT unique_application UNIQUE (job_seeker_id, job_id)
);
