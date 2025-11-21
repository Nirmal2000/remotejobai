-- Create indexes for all tables (T023)

-- job_seekers indexes
CREATE INDEX IF NOT EXISTS idx_job_seekers_email ON job_seekers(email);
CREATE INDEX IF NOT EXISTS idx_job_seekers_country ON job_seekers(country);
CREATE INDEX IF NOT EXISTS idx_job_seekers_experience ON job_seekers(years_experience);
CREATE INDEX IF NOT EXISTS idx_job_seekers_created_at ON job_seekers(created_at DESC);

-- employers indexes
CREATE INDEX IF NOT EXISTS idx_employers_email ON employers(contact_email);
CREATE INDEX IF NOT EXISTS idx_employers_company ON employers(company_name);

-- admin_users indexes
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email);

-- jobs indexes
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_jobs_category ON jobs(category);
CREATE INDEX IF NOT EXISTS idx_jobs_remote ON jobs(remote);
CREATE INDEX IF NOT EXISTS idx_jobs_employment_type ON jobs(employment_type);
CREATE INDEX IF NOT EXISTS idx_jobs_posted_date ON jobs(posted_date DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_featured ON jobs(featured);
CREATE INDEX IF NOT EXISTS idx_jobs_slug ON jobs(slug);
CREATE INDEX IF NOT EXISTS idx_jobs_valid_through ON jobs(valid_through);

-- Full-text search index for jobs
CREATE INDEX IF NOT EXISTS idx_jobs_search ON jobs USING GIN (
  to_tsvector('english', title || ' ' || description || ' ' || requirements)
);

-- resumes indexes
CREATE INDEX IF NOT EXISTS idx_resumes_uploaded_at ON resumes(uploaded_at DESC);

-- applications indexes
CREATE INDEX IF NOT EXISTS idx_applications_job_seeker ON applications(job_seeker_id);
CREATE INDEX IF NOT EXISTS idx_applications_job ON applications(job_id);
CREATE INDEX IF NOT EXISTS idx_applications_created_at ON applications(created_at DESC);

-- saved_jobs indexes
CREATE INDEX IF NOT EXISTS idx_saved_jobs_job_seeker ON saved_jobs(job_seeker_id);
CREATE INDEX IF NOT EXISTS idx_saved_jobs_job ON saved_jobs(job_id);
CREATE INDEX IF NOT EXISTS idx_saved_jobs_saved_at ON saved_jobs(saved_at DESC);

-- job_alerts indexes
CREATE INDEX IF NOT EXISTS idx_job_alerts_job_seeker ON job_alerts(job_seeker_id);
CREATE INDEX IF NOT EXISTS idx_job_alerts_status ON job_alerts(status);
CREATE INDEX IF NOT EXISTS idx_job_alerts_last_sent ON job_alerts(last_sent_at);

-- GIN index for JSONB filters in job_alerts
CREATE INDEX IF NOT EXISTS idx_job_alerts_filters ON job_alerts USING GIN (filters);

-- payment_transactions indexes
CREATE INDEX IF NOT EXISTS idx_payment_transactions_job ON payment_transactions(job_id);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_provider_id ON payment_transactions(provider_transaction_id);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_status ON payment_transactions(status);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_created_at ON payment_transactions(created_at DESC);

-- api_logs indexes
CREATE INDEX IF NOT EXISTS idx_api_logs_job ON api_logs(job_id);
CREATE INDEX IF NOT EXISTS idx_api_logs_api_name ON api_logs(api_name);
CREATE INDEX IF NOT EXISTS idx_api_logs_created_at ON api_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_api_logs_response_status ON api_logs(response_status);
