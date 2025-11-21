-- Create jobs table (T016)
-- Represents job postings

CREATE TABLE IF NOT EXISTS jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_id UUID NOT NULL REFERENCES employers(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Job details
  title VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL, -- 'ai-role' or 'ai-training'
  slug VARCHAR(300) NOT NULL, -- URL-friendly slug

  -- Location
  city VARCHAR(100),
  country VARCHAR(2), -- ISO 3166-1 alpha-2
  remote BOOLEAN NOT NULL DEFAULT FALSE,

  -- Salary (optional)
  salary_min INT,
  salary_max INT,
  salary_currency VARCHAR(3), -- ISO 4217 currency code (USD, EUR, GBP, etc.)

  -- Employment
  employment_type VARCHAR(50) NOT NULL, -- 'full-time', 'part-time', 'contract', 'internship'

  -- Content (rich text HTML)
  description TEXT NOT NULL,
  requirements TEXT NOT NULL,
  benefits TEXT,

  -- Application method
  application_method VARCHAR(20) NOT NULL, -- 'external' or 'internal'
  external_url VARCHAR(500), -- Required if application_method = 'external'

  -- Status workflow
  status VARCHAR(20) NOT NULL DEFAULT 'pending_review',
  -- Values: 'draft', 'pending_review', 'approved', 'rejected', 'archived'

  -- Featured flag
  featured BOOLEAN NOT NULL DEFAULT FALSE,

  -- SEO fields
  posted_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  valid_through TIMESTAMPTZ, -- Job expiry date

  -- Company branding
  company_logo_url VARCHAR(500),

  CONSTRAINT valid_category CHECK (category IN ('ai-role', 'ai-training')),
  CONSTRAINT valid_employment_type CHECK (employment_type IN ('full-time', 'part-time', 'contract', 'internship')),
  CONSTRAINT valid_application_method CHECK (application_method IN ('external', 'internal')),
  CONSTRAINT valid_status CHECK (status IN ('draft', 'pending_review', 'approved', 'rejected', 'archived')),
  CONSTRAINT external_url_required CHECK (
    application_method = 'internal' OR external_url IS NOT NULL
  ),
  CONSTRAINT valid_salary CHECK (
    (salary_min IS NULL AND salary_max IS NULL) OR
    (salary_min IS NOT NULL AND salary_max IS NOT NULL AND salary_min <= salary_max)
  )
);

-- Add update trigger for updated_at
CREATE TRIGGER update_jobs_updated_at
  BEFORE UPDATE ON jobs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
