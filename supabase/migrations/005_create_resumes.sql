-- Create resumes table (T017)
-- Stores metadata for uploaded resume PDFs (files stored in Supabase Storage)

CREATE TABLE IF NOT EXISTS resumes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_seeker_id UUID NOT NULL REFERENCES job_seekers(id) ON DELETE CASCADE,

  -- File metadata
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL, -- Supabase Storage path
  file_size_bytes INT NOT NULL,
  mime_type VARCHAR(50) NOT NULL DEFAULT 'application/pdf',

  -- Timestamps
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT valid_file_size CHECK (file_size_bytes <= 5242880), -- 5MB max
  CONSTRAINT valid_mime_type CHECK (mime_type = 'application/pdf')
);

-- Only one resume per job seeker (latest replaces old)
CREATE UNIQUE INDEX idx_resumes_job_seeker_id ON resumes(job_seeker_id);

-- Add update trigger for updated_at
CREATE TRIGGER update_resumes_updated_at
  BEFORE UPDATE ON resumes
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
