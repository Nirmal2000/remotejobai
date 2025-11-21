-- Create saved_jobs table (T019)
-- Tracks jobs bookmarked by job seekers

CREATE TABLE IF NOT EXISTS saved_jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_seeker_id UUID NOT NULL REFERENCES job_seekers(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT unique_saved_job UNIQUE (job_seeker_id, job_id)
);
