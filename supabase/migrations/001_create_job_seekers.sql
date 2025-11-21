-- Create job_seekers table (T013)
-- Represents registered job seekers with their profile information

CREATE TABLE IF NOT EXISTS job_seekers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Auth fields (synced with Supabase Auth)
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Profile fields
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  country VARCHAR(2) NOT NULL, -- ISO 3166-1 alpha-2 code
  years_experience VARCHAR(20) NOT NULL, -- '0-1', '1-3', '3-5', '5-10', '10+'
  primary_skills TEXT[], -- Array of skill strings

  -- Extended profile
  role_title VARCHAR(200), -- e.g., "AI Engineer", "Prompt Engineer"
  experience_level VARCHAR(50), -- 'entry', 'mid', 'senior', 'lead'
  skills TEXT[], -- Extended skills list
  linkedin_url VARCHAR(500),
  github_url VARCHAR(500),
  portfolio_url VARCHAR(500),
  personal_website_url VARCHAR(500),

  -- Terms acceptance
  terms_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  terms_accepted_at TIMESTAMPTZ,
  terms_acceptance_ip INET,

  -- Email preferences
  email_opt_in BOOLEAN NOT NULL DEFAULT FALSE,

  -- Resume tracking
  resume_uploaded BOOLEAN NOT NULL DEFAULT FALSE,

  CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$')
);

-- Add update trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_job_seekers_updated_at
  BEFORE UPDATE ON job_seekers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
