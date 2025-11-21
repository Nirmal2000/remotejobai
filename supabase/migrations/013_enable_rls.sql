-- Enable Row Level Security for all tables (T025)

-- Enable RLS on all tables
ALTER TABLE job_seekers ENABLE ROW LEVEL SECURITY;
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE employers ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_logs ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- JOB SEEKERS POLICIES
-- =====================================================

-- Job seekers can read their own profile
CREATE POLICY "job_seekers_read_own" ON job_seekers
  FOR SELECT USING (auth.uid() = id);

-- Job seekers can update their own profile
CREATE POLICY "job_seekers_update_own" ON job_seekers
  FOR UPDATE USING (auth.uid() = id);

-- Anyone can create a job seeker profile (registration)
CREATE POLICY "public_create_job_seeker" ON job_seekers
  FOR INSERT WITH CHECK (true);

-- Admins can read all profiles
CREATE POLICY "admins_read_all_job_seekers" ON job_seekers
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- =====================================================
-- RESUMES POLICIES
-- =====================================================

-- Job seekers can manage their own resume
CREATE POLICY "job_seekers_manage_own_resume" ON resumes
  FOR ALL USING (auth.uid() = job_seeker_id);

-- Admins can read all resumes
CREATE POLICY "admins_read_all_resumes" ON resumes
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- =====================================================
-- EMPLOYERS POLICIES
-- =====================================================

-- Anyone can create employer record (public job posting form)
CREATE POLICY "public_create_employer" ON employers
  FOR INSERT WITH CHECK (true);

-- Admins can read all employers
CREATE POLICY "admins_read_all_employers" ON employers
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- =====================================================
-- ADMIN USERS POLICIES
-- =====================================================

-- Admins can read their own profile
CREATE POLICY "admins_read_own" ON admin_users
  FOR SELECT USING (auth.uid() = id);

-- =====================================================
-- JOBS POLICIES
-- =====================================================

-- Public can read approved jobs
CREATE POLICY "public_read_approved_jobs" ON jobs
  FOR SELECT USING (status = 'approved');

-- Admins can read/update all jobs
CREATE POLICY "admins_manage_all_jobs" ON jobs
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Anyone can create jobs (for employer posting form)
CREATE POLICY "public_create_jobs" ON jobs
  FOR INSERT WITH CHECK (true);

-- =====================================================
-- APPLICATIONS POLICIES
-- =====================================================

-- Job seekers can read their own applications
CREATE POLICY "job_seekers_read_own_applications" ON applications
  FOR SELECT USING (auth.uid() = job_seeker_id);

-- Job seekers can create applications
CREATE POLICY "job_seekers_create_applications" ON applications
  FOR INSERT WITH CHECK (auth.uid() = job_seeker_id);

-- Admins can read all applications
CREATE POLICY "admins_read_all_applications" ON applications
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- =====================================================
-- SAVED JOBS POLICIES
-- =====================================================

-- Job seekers can manage their own saved jobs
CREATE POLICY "job_seekers_manage_own_saved_jobs" ON saved_jobs
  FOR ALL USING (auth.uid() = job_seeker_id);

-- =====================================================
-- JOB ALERTS POLICIES
-- =====================================================

-- Job seekers can manage their own job alerts
CREATE POLICY "job_seekers_manage_own_alerts" ON job_alerts
  FOR ALL USING (auth.uid() = job_seeker_id);

-- Admins can read all alerts
CREATE POLICY "admins_read_all_alerts" ON job_alerts
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- =====================================================
-- PAYMENT TRANSACTIONS POLICIES
-- =====================================================

-- Admins can read all payment transactions
CREATE POLICY "admins_read_all_payments" ON payment_transactions
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- System can create payment transactions (webhooks)
CREATE POLICY "system_create_payments" ON payment_transactions
  FOR INSERT WITH CHECK (true);

-- =====================================================
-- API LOGS POLICIES
-- =====================================================

-- Admins can read all API logs
CREATE POLICY "admins_read_all_api_logs" ON api_logs
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- System can create API logs
CREATE POLICY "system_create_api_logs" ON api_logs
  FOR INSERT WITH CHECK (true);
